import "server-only";

import type postgres from "postgres";

const TRACKING_REFERENCE = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export interface StaffInquiry {
  trackingReference: string;
  productId: string;
  quantity: number;
  contactName: string;
  contactEmail: string;
  message: string | null;
  createdAt: Date;
  status: string;
}

export type StaffInquiryLookupResult =
  | { kind: "found"; inquiry: StaffInquiry }
  | { kind: "not_found" }
  | { kind: "invalid_reference" }
  | { kind: "database_error" };

export async function lookupStaffInquiryByTrackingReference(
  database: postgres.Sql,
  trackingReference: unknown,
): Promise<StaffInquiryLookupResult> {
  if (
    typeof trackingReference !== "string" ||
    !TRACKING_REFERENCE.test(trackingReference)
  ) {
    return { kind: "invalid_reference" };
  }

  try {
    const [inquiry] = await database<StaffInquiry[]>`
      select
        tracking_reference as "trackingReference",
        product_id as "productId",
        quantity,
        contact_name as "contactName",
        contact_email as "contactEmail",
        message,
        created_at as "createdAt",
        status
      from siemiran_inquiry.lookup_by_tracking_reference(${trackingReference}::uuid)
    `;

    return inquiry ? { kind: "found", inquiry } : { kind: "not_found" };
  } catch {
    return { kind: "database_error" };
  }
}
