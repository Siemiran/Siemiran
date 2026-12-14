"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";

import type { ProductInquiryIdentityDTO } from "@/features/products/copy/product-copy.public-types";
import type { ProductInquiryInput } from "../lib/inquiry.schema";
import {
  sendInquiry,
  type InquiryAttempt,
  type InquirySubmission,
} from "../lib/inquiry.submission";
import ProductInquiry from "./ProductInquiry";

interface ProductInquiryTriggerProps {
  product: ProductInquiryIdentityDTO;
}

export default function ProductInquiryTrigger({
  product,
}: ProductInquiryTriggerProps) {
  const t = useTranslations("Products");
  const [open, setOpen] = useState(false);
  const [submission, setSubmission] = useState<InquirySubmission | null>(null);
  const currentSubmission = useRef<InquirySubmission | null>(null);

  function updateSubmission(next: InquirySubmission | null) {
    currentSubmission.current = next;
    setSubmission(next);
  }

  async function send(attempt: InquiryAttempt) {
    const pending: InquirySubmission = {
      key: attempt.key,
      payload: attempt.payload,
      result: { status: "sending" },
    };
    updateSubmission(pending);

    const result = await sendInquiry(pending);
    // Starting a new inquiry clears this attempt even if its response is still in flight.
    if (currentSubmission.current === pending) {
      updateSubmission({ ...pending, result });
    }
  }

  function submit(input: ProductInquiryInput) {
    if (currentSubmission.current === null) {
      void send({ key: crypto.randomUUID(), payload: { ...input } });
    }
  }

  function retry() {
    const current = currentSubmission.current;
    if (current?.result.status === "retry") {
      void send(current);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-lg bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700 focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:outline-none"
      >
        {t("inquiry")}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/50 px-4 py-8">
          <div className="mx-auto flex min-h-full max-w-2xl items-center justify-center">
            <ProductInquiry
              product={product}
              submission={submission}
              onSubmit={submit}
              onRetry={retry}
              onNewInquiry={() => updateSubmission(null)}
              onClose={() => setOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
