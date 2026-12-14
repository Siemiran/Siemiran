import {
  INQUIRY_DELIVERY_UNAVAILABLE,
  INQUIRY_IDEMPOTENCY_CONFLICT,
  INQUIRY_RATE_LIMITED,
  type ProductInquiryInput,
} from "./inquiry.schema";
import type { InquiryValidationResult } from "./inquiry.validation";

type FieldErrors = InquiryValidationResult["errors"];

export interface InquiryAttempt {
  key: string;
  payload: Readonly<ProductInquiryInput>;
}

type InquiryResult =
  | { status: "saved"; trackingReference: string }
  | {
      status: "retry";
      message:
        | "deliveryUnavailable"
        | "changedSubmission"
        | "rateLimited"
        | "submitError"
        | "connectionError";
      errors?: FieldErrors;
    };

export interface InquirySubmission extends InquiryAttempt {
  result: { status: "sending" } | InquiryResult;
}

interface InquiryResponse {
  success?: boolean;
  code?: string;
  trackingReference?: string;
  errors?: FieldErrors;
}

export async function sendInquiry({
  key,
  payload,
}: InquiryAttempt): Promise<InquiryResult> {
  try {
    const response = await fetch("/api/inquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": key,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
    const data: InquiryResponse | null = await response
      .json()
      .catch(() => null);

    if (
      response.status === 503 &&
      data?.code === INQUIRY_DELIVERY_UNAVAILABLE
    ) {
      return { status: "retry", message: "deliveryUnavailable" };
    }
    if (
      response.status === 409 &&
      data?.code === INQUIRY_IDEMPOTENCY_CONFLICT
    ) {
      return { status: "retry", message: "changedSubmission" };
    }
    if (response.status === 429 && data?.code === INQUIRY_RATE_LIMITED) {
      return { status: "retry", message: "rateLimited" };
    }
    if (
      (response.status === 200 || response.status === 201) &&
      data?.success === true &&
      typeof data.trackingReference === "string" &&
      data.trackingReference
    ) {
      return { status: "saved", trackingReference: data.trackingReference };
    }

    return { status: "retry", message: "submitError", errors: data?.errors };
  } catch {
    return { status: "retry", message: "connectionError" };
  }
}
