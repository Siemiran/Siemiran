export const INQUIRY_DELIVERY_UNAVAILABLE = "INQUIRY_DELIVERY_UNAVAILABLE";
export const INQUIRY_IDEMPOTENCY_CONFLICT = "INQUIRY_IDEMPOTENCY_CONFLICT";
export const INQUIRY_RATE_LIMITED = "INQUIRY_RATE_LIMITED";
export const INQUIRY_MAX_BODY_BYTES = 24 * 1024;
export const INQUIRY_MAX_QUANTITY = 2_147_483_647;
export const INQUIRY_QUANTITY_TOO_LARGE = "Quantity is too large.";
export const INQUIRY_TEXT_INVALID =
  "Inquiry text is too long or contains an invalid character.";

export const INQUIRY_TEXT_LIMITS = {
  productId: 128,
  productTitle: 300,
  partNumber: 96,
  name: 120,
  email: 254,
  message: 2000,
} as const;

export interface ProductInquiryInput {
  productId: string;
  productTitle: string;
  partNumber: string;
  quantity: number;
  name: string;
  email: string;
  message?: string;
}
