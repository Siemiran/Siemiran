"use client";

import { type FormEvent, useState } from "react";
import { useTranslations } from "next-intl";

import type { ProductInquiryIdentityDTO } from "@/features/products/copy/product-copy.public-types";
import {
  INQUIRY_MAX_QUANTITY,
  INQUIRY_QUANTITY_TOO_LARGE,
  INQUIRY_TEXT_INVALID,
  INQUIRY_TEXT_LIMITS,
  type ProductInquiryInput,
} from "../lib/inquiry.schema";
import type { InquirySubmission } from "../lib/inquiry.submission";
import { validateProductInquiry } from "../lib/inquiry.validation";

interface ProductInquiryProps {
  product: ProductInquiryIdentityDTO;
  submission: InquirySubmission | null;
  onSubmit: (input: ProductInquiryInput) => void;
  onRetry: () => void;
  onNewInquiry: () => void;
  onClose?: () => void;
}

export default function ProductInquiry({
  product,
  submission,
  onSubmit,
  onRetry,
  onNewInquiry,
  onClose,
}: ProductInquiryProps) {
  const t = useTranslations("Inquiry");
  const [quantity, setQuantity] = useState("1");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [draftErrors, setDraftErrors] = useState<
    Partial<Record<keyof ProductInquiryInput, string>>
  >({});
  const [draftError, setDraftError] = useState("");

  const original = submission?.payload;
  const result = submission?.result;
  const submitting = result?.status === "sending";
  const trackingReference =
    result?.status === "saved" ? result.trackingReference : "";

  function localizeValidationErrors(
    validationErrors: Partial<Record<keyof ProductInquiryInput, string>>,
    input: ProductInquiryInput
  ) {
    const localizedErrors: Partial<Record<keyof ProductInquiryInput, string>> =
      {};

    if (validationErrors.quantity) {
      localizedErrors.quantity =
        validationErrors.quantity === INQUIRY_QUANTITY_TOO_LARGE
          ? t("validation.quantityMax", { max: INQUIRY_MAX_QUANTITY })
          : t("validation.quantityMin");
    }

    if (validationErrors.name) {
      localizedErrors.name = t("validation.nameRequired");
    }

    if (validationErrors.email) {
      localizedErrors.email = input.email.trim()
        ? t("validation.emailInvalid")
        : t("validation.emailRequired");
    }

    for (const field of ["name", "email", "message"] as const) {
      if (validationErrors[field] === INQUIRY_TEXT_INVALID) {
        localizedErrors[field] = t("validation.textInvalid", {
          max: INQUIRY_TEXT_LIMITS[field],
        });
      }
    }

    const hasUnmappedErrors = Object.keys(validationErrors).some(
      (field) => !(field in localizedErrors)
    );

    return { localizedErrors, hasUnmappedErrors };
  }

  const serverValidation =
    original && result?.status === "retry" && result.errors
      ? localizeValidationErrors(result.errors, original)
      : null;
  const errors = serverValidation?.localizedErrors ?? draftErrors;
  const hasFieldErrors =
    serverValidation &&
    Object.keys(serverValidation.localizedErrors).length > 0 &&
    !serverValidation.hasUnmappedErrors;
  const submitError =
    result?.status === "retry" && !hasFieldErrors
      ? t(result.message)
      : draftError;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submission) {
      if (result?.status === "retry") onRetry();
      return;
    }

    const input: ProductInquiryInput = {
      productId: product.id,
      productTitle: product.title,
      partNumber: product.partNumber,
      quantity: Number(quantity),
      name,
      email,
      message: message || undefined,
    };

    const validation = validateProductInquiry(input);

    if (!validation.valid) {
      const { localizedErrors, hasUnmappedErrors } = localizeValidationErrors(
        validation.errors,
        input
      );
      setDraftErrors(localizedErrors);
      setDraftError(
        hasUnmappedErrors || Object.keys(localizedErrors).length === 0
          ? t("submitError")
          : ""
      );
      return;
    }

    setDraftErrors({});
    setDraftError("");
    try {
      onSubmit(input);
    } catch {
      setDraftError(t("connectionError"));
    }
  }

  function startNewInquiry() {
    setQuantity("1");
    setName("");
    setEmail("");
    setMessage("");
    setDraftErrors({});
    setDraftError("");
    onNewInquiry();
  }

  return (
    <section
      aria-labelledby="product-inquiry-title"
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="product-inquiry-title"
              className="text-xl font-bold text-slate-900"
            >
              {t("title")}
            </h2>

            <p className="mt-1 text-sm text-slate-500">{t("description")}</p>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={t("close")}
              className="rounded-lg px-2 py-1 text-xl leading-none text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              ×
            </button>
          )}
        </div>

        <div className="mt-4 rounded-lg bg-slate-50 p-4">
          <p className="text-sm font-semibold text-slate-900">
            <bdi dir="ltr">{product.title}</bdi>
          </p>

          <p className="mt-1 font-mono text-xs text-slate-500">
            <bdi dir="ltr">{product.partNumber}</bdi>
          </p>
        </div>
      </div>

      {trackingReference && (
        <div
          role="status"
          className="space-y-2 rounded-lg bg-emerald-50 p-4 text-emerald-900"
        >
          <p>{t("saved")}</p>
          <p>
            {t("trackingReference")}{" "}
            <bdi dir="ltr" className="font-mono break-all">
              {trackingReference}
            </bdi>
          </p>
        </div>
      )}

      <form
        hidden={Boolean(trackingReference)}
        onSubmit={handleSubmit}
        className="space-y-5"
        noValidate
      >
        {original && (
          <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
            {t("uncertainSubmission")}
          </p>
        )}
        {submitError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {submitError}
          </div>
        )}
        <div>
          <label
            htmlFor="inquiry-quantity"
            className="block text-sm font-medium text-slate-700"
          >
            {t("quantity")}
          </label>

          <input
            id="inquiry-quantity"
            name="quantity"
            type="number"
            dir="ltr"
            min="1"
            max={INQUIRY_MAX_QUANTITY}
            step="1"
            required
            readOnly={Boolean(original)}
            value={original ? String(original.quantity) : quantity}
            onChange={(event) => setQuantity(event.target.value)}
            aria-invalid={Boolean(errors.quantity)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          />

          {errors.quantity && (
            <p className="mt-1 text-xs text-red-600">{errors.quantity}</p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="inquiry-name"
              className="block text-sm font-medium text-slate-700"
            >
              {t("name")}
            </label>

            <input
              id="inquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={INQUIRY_TEXT_LIMITS.name}
              required
              readOnly={Boolean(original)}
              value={original?.name ?? name}
              onChange={(event) => setName(event.target.value)}
              aria-invalid={Boolean(errors.name)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
            />

            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="inquiry-email"
              className="block text-sm font-medium text-slate-700"
            >
              {t("email")}
            </label>

            <input
              id="inquiry-email"
              name="email"
              type="email"
              dir="ltr"
              autoComplete="email"
              maxLength={INQUIRY_TEXT_LIMITS.email}
              required
              readOnly={Boolean(original)}
              value={original?.email ?? email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={Boolean(errors.email)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
            />

            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="inquiry-message"
            className="block text-sm font-medium text-slate-700"
          >
            {t("message")}
          </label>

          <textarea
            id="inquiry-message"
            name="message"
            rows={5}
            maxLength={INQUIRY_TEXT_LIMITS.message}
            aria-invalid={Boolean(errors.message)}
            readOnly={Boolean(original)}
            value={original ? (original.message ?? "") : message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={t("messagePlaceholder")}
            className="mt-1.5 w-full resize-y rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-600">{errors.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-cyan-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700 focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting
            ? t("submitting")
            : original
              ? t("retryOriginal")
              : t("submit")}
        </button>
      </form>

      {submission && (
        <button
          type="button"
          onClick={startNewInquiry}
          className="mt-4 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-cyan-600"
        >
          {t("startNew")}
        </button>
      )}
    </section>
  );
}
