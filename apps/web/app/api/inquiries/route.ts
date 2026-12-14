import { NextResponse } from "next/server";

import {
  INQUIRY_DELIVERY_UNAVAILABLE,
  INQUIRY_IDEMPOTENCY_CONFLICT,
  INQUIRY_MAX_BODY_BYTES,
  INQUIRY_RATE_LIMITED,
  type ProductInquiryInput,
} from "@/features/products/lib/inquiry.schema";
import {
  normalizeInquiryText,
  validateProductInquiry,
} from "@/features/products/lib/inquiry.validation";
import {
  getLocalInquiryDatabase,
  saveInquiry,
} from "@/features/products/repository/inquiry.repository";
import { getProductById } from "@/features/products/repository/product.repository";

export const runtime = "nodejs";

const UUID_V4 =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 30;
let rateWindowEnds = 0;
let submissionsInWindow = 0;

export async function POST(request: Request) {
  let body: Record<string, unknown> | null;
  try {
    body = await readInquiryBody(request);
  } catch {
    return invalidRequest();
  }
  if (body === null) {
    return NextResponse.json({ success: false }, { status: 413 });
  }

  const input: ProductInquiryInput = {
    productId: typeof body.productId === "string" ? body.productId : "",
    productTitle:
      typeof body.productTitle === "string" ? body.productTitle : "",
    partNumber: typeof body.partNumber === "string" ? body.partNumber : "",
    quantity:
      typeof body.quantity === "number" || typeof body.quantity === "string"
        ? Number(body.quantity)
        : NaN,
    name: typeof body.name === "string" ? body.name : "",
    email: typeof body.email === "string" ? body.email : "",
    message: typeof body.message === "string" ? body.message : undefined,
  };

  const validation = validateProductInquiry(input);
  if (!validation.valid) {
    return NextResponse.json(
      { success: false, errors: validation.errors },
      { status: 400 }
    );
  }

  const database = getLocalInquiryDatabase();
  if (!database) {
    return deliveryUnavailable();
  }

  const { hostname, origin } = new URL(request.url);
  const requestOrigin = request.headers.get("origin");
  if (
    !["127.0.0.1", "localhost", "[::1]"].includes(hostname) ||
    (requestOrigin !== null && requestOrigin !== origin)
  ) {
    return NextResponse.json({ success: false }, { status: 403 });
  }

  const idempotencyKey = request.headers.get("idempotency-key");
  const contentType = request.headers
    .get("content-type")
    ?.split(";")[0]
    .trim()
    .toLowerCase();
  if (
    !idempotencyKey ||
    !UUID_V4.test(idempotencyKey) ||
    contentType !== "application/json"
  ) {
    return invalidRequest();
  }

  const now = Date.now();
  if (now >= rateWindowEnds) {
    rateWindowEnds = now + RATE_WINDOW_MS;
    submissionsInWindow = 0;
  }
  if (submissionsInWindow >= RATE_LIMIT) {
    return NextResponse.json(
      { success: false, code: INQUIRY_RATE_LIMITED },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil((rateWindowEnds - now) / 1000)),
        },
      }
    );
  }
  submissionsInWindow++;

  const product = getProductById(normalizeInquiryText(input.productId));
  if (!product) {
    return NextResponse.json(
      { success: false, errors: { productId: "Unknown product." } },
      { status: 400 }
    );
  }

  try {
    const result = await saveInquiry(database, idempotencyKey, {
      productId: product.id,
      quantity: input.quantity,
      name: normalizeInquiryText(input.name),
      email: normalizeInquiryText(input.email),
      message: normalizeInquiryText(input.message ?? "") || null,
    });

    if (result.kind === "conflict") {
      return NextResponse.json(
        { success: false, code: INQUIRY_IDEMPOTENCY_CONFLICT },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { success: true, trackingReference: result.trackingReference },
      { status: result.kind === "created" ? 201 : 200 }
    );
  } catch {
    // A failed commit acknowledgment can leave a saved inquiry. Retry with the same key.
    console.warn("Inquiry database operation unavailable");
    return deliveryUnavailable();
  }
}

async function readInquiryBody(
  request: Request
): Promise<Record<string, unknown> | null> {
  if (!request.body) {
    throw new Error("Missing inquiry body");
  }
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let json = "";

  try {
    for (
      let chunk = await reader.read();
      !chunk.done;
      chunk = await reader.read()
    ) {
      bytes += chunk.value.byteLength;
      if (bytes > INQUIRY_MAX_BODY_BYTES) {
        void reader.cancel().catch(() => undefined);
        return null;
      }
      json += decoder.decode(chunk.value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }

  const body: unknown = JSON.parse(json + decoder.decode());
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("Invalid inquiry JSON");
  }
  return body as Record<string, unknown>;
}

function invalidRequest() {
  return NextResponse.json(
    { success: false, message: "Invalid request." },
    { status: 400 }
  );
}

function deliveryUnavailable() {
  return NextResponse.json(
    { success: false, code: INQUIRY_DELIVERY_UNAVAILABLE },
    { status: 503 }
  );
}
