import "server-only";

import { createHash, randomUUID } from "node:crypto";
import postgres from "postgres";

import type { ProductInquiryInput } from "../lib/inquiry.schema";

type InquiryRecord = Pick<
  ProductInquiryInput,
  "productId" | "quantity" | "name" | "email"
> & {
  message: string | null;
};

type SaveResult =
  | { kind: "created" | "replayed"; trackingReference: string }
  | { kind: "conflict" };

let sql: ReturnType<typeof postgres> | undefined;

export function getLocalInquiryDatabase() {
  if (
    process.env.NODE_ENV !== "development" ||
    process.env.INQUIRY_LOCAL_PERSISTENCE !== "1" ||
    !process.env.INQUIRY_DATABASE_URL
  ) {
    return null;
  }

  try {
    const url = new URL(process.env.INQUIRY_DATABASE_URL);
    if (
      !["postgres:", "postgresql:"].includes(url.protocol) ||
      url.hostname !== "127.0.0.1" ||
      url.username !== "siemiran_inquiry_app" ||
      !url.password ||
      !/^\/[a-z][a-z0-9_]{0,62}$/.test(url.pathname) ||
      url.search ||
      url.hash
    ) {
      return null;
    }

    return (sql ??= postgres({
      host: url.hostname,
      port: Number(url.port || "5432"),
      database: url.pathname.slice(1),
      username: url.username,
      password: decodeURIComponent(url.password),
      ssl: false,
      max: 4,
      connect_timeout: 3,
      idle_timeout: 5,
      connection: {
        statement_timeout: 4000,
        idle_in_transaction_session_timeout: 5000,
      },
      onnotice: () => undefined,
    }));
  } catch {
    return null;
  }
}

export async function saveInquiry(
  database: NonNullable<ReturnType<typeof getLocalInquiryDatabase>>,
  idempotencyKey: string,
  inquiry: InquiryRecord
): Promise<SaveResult> {
  const { productId, quantity, name, email, message } = inquiry;
  const payloadHash = createHash("sha256")
    .update(JSON.stringify([productId, quantity, name, email, message]))
    .digest("hex");

  return database.begin(
    "isolation level read committed",
    async (transaction) => {
      await transaction`set local synchronous_commit = on`;
      const [inserted] = await transaction<{ tracking_reference: string }[]>`
      insert into siemiran_inquiry.inquiries (
        idempotency_key, tracking_reference, payload_hash,
        product_id, quantity, contact_name, contact_email, message
      ) values (
        ${idempotencyKey}, ${randomUUID()}, ${payloadHash},
        ${productId}, ${quantity}, ${name}, ${email}, ${message}
      )
      on conflict (idempotency_key) do nothing
      returning tracking_reference
    `;

      if (inserted) {
        return {
          kind: "created",
          trackingReference: inserted.tracking_reference,
        };
      }

      // A separate statement sees a concurrent insert that won the conflict.
      const [existing] = await transaction<
        { tracking_reference: string; payload_hash: string }[]
      >`
      select tracking_reference, payload_hash
      from siemiran_inquiry.inquiries
      where idempotency_key = ${idempotencyKey}
    `;

      if (!existing) {
        throw new Error("Inquiry receipt unavailable");
      }
      if (existing.payload_hash !== payloadHash) {
        return { kind: "conflict" };
      }
      return {
        kind: "replayed",
        trackingReference: existing.tracking_reference,
      };
    }
  );
}
