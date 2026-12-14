import {
  INQUIRY_MAX_QUANTITY,
  INQUIRY_QUANTITY_TOO_LARGE,
  INQUIRY_TEXT_INVALID,
  INQUIRY_TEXT_LIMITS,
  type ProductInquiryInput,
} from "./inquiry.schema";

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ProductInquiryInput, string>>;
}

export function normalizeInquiryText(value: string) {
  return value.trim().normalize("NFC");
}

export function validateProductInquiry(
  input: ProductInquiryInput
): InquiryValidationResult {
  const errors: InquiryValidationResult["errors"] = {};

  if (!input.productId.trim()) {
    errors.productId = "Product is required.";
  }

  if (!input.productTitle.trim()) {
    errors.productTitle = "Product title is required.";
  }

  if (!input.partNumber.trim()) {
    errors.partNumber = "Part number is required.";
  }

  if (!Number.isInteger(input.quantity) || input.quantity < 1) {
    errors.quantity = "Quantity must be at least 1.";
  } else if (input.quantity > INQUIRY_MAX_QUANTITY) {
    errors.quantity = INQUIRY_QUANTITY_TOO_LARGE;
  }

  if (!input.name.trim()) {
    errors.name = "Name is required.";
  }

  const email = normalizeInquiryText(input.email);
  if (!email) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  for (const field of Object.keys(INQUIRY_TEXT_LIMITS) as Array<
    keyof typeof INQUIRY_TEXT_LIMITS
  >) {
    const value = input[field];
    if (
      value !== undefined &&
      (value.length > INQUIRY_TEXT_LIMITS[field] ||
        normalizeInquiryText(value).length > INQUIRY_TEXT_LIMITS[field] ||
        value.includes("\0") ||
        /[\uD800-\uDFFF]/u.test(value))
    ) {
      errors[field] = INQUIRY_TEXT_INVALID;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
