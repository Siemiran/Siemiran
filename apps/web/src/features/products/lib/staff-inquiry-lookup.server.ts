import "server-only";

import type postgres from "postgres";

import {
  lookupStaffInquiryByTrackingReference,
  type StaffInquiryLookupResult,
} from "../repository/staff-inquiry.repository";

export interface VerifiedStaffInquiryIdentity {
  readonly subject: string;
}

export interface StaffInquiryIdentity {
  /** Verify the current server session and required MFA. Return null if either is insufficient. */
  verifySessionWithMfa(): Promise<VerifiedStaffInquiryIdentity | null>;
  /** Read current directory membership for the verified identity. Throw if unavailable. */
  hasCurrentStaffMembership(
    identity: VerifiedStaffInquiryIdentity
  ): Promise<boolean>;
}

export type AuthorizedStaffInquiryLookupResult =
  | StaffInquiryLookupResult
  | { kind: "unauthenticated" }
  | { kind: "forbidden" }
  | { kind: "unavailable" };

export async function lookupAuthorizedStaffInquiry(
  identity: StaffInquiryIdentity,
  staffDatabase: postgres.Sql,
  trackingReference: unknown
): Promise<AuthorizedStaffInquiryLookupResult> {
  try {
    const verifiedIdentity = await identity.verifySessionWithMfa();
    if (!verifiedIdentity) {
      return { kind: "unauthenticated" };
    }

    const isCurrentStaffMember =
      await identity.hasCurrentStaffMembership(verifiedIdentity);
    if (isCurrentStaffMember !== true) {
      return { kind: "forbidden" };
    }
  } catch {
    return { kind: "unavailable" };
  }

  return lookupStaffInquiryByTrackingReference(
    staffDatabase,
    trackingReference
  );
}
