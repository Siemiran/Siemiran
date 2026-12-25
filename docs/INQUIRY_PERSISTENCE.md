# Local inquiry persistence

SIE-P02-DB-001 stores synthetic product inquiries in an isolated PostgreSQL database when explicitly enabled in the Next.js development server. The default configuration and every production build retain the inquiry availability safeguard.

## Set up the isolated database

1. Start a dedicated PostgreSQL instance listening on `127.0.0.1` with SCRAM password authentication and UTF-8. Create the empty `siemiran_inquiry_test` database as the local PostgreSQL administrator.
2. From `apps/web`, run the versioned migration once as that administrator.

   ```powershell
   psql -h 127.0.0.1 -p <port> -U postgres -d siemiran_inquiry_test -v ON_ERROR_STOP=1 -f db/migrations/0001_create_inquiries.sql
   ```

3. In an administrator `psql` session, use `\password siemiran_inquiry_app` to set a generated local password. The migration creates this login without a password, gives it access to the inquiry schema, and grants only the insert and receipt-lookup permissions it needs. Keep the migration owner and administrator connection out of the web app. Use a fresh cluster for another copy of this migration because the login is cluster-wide.
4. Set `INQUIRY_LOCAL_PERSISTENCE=1` and `INQUIRY_DATABASE_URL=postgresql://siemiran_inquiry_app:<encoded-password>@127.0.0.1:<port>/siemiran_inquiry_test` in the server process environment or the ignored `apps/web/.env.local`. Percent-encode the password if needed. Start the server from `apps/web` with `npm run dev -- --hostname localhost`. Open the site using `http://localhost:<port>` so the default Persian locale rewrite uses the same host.

## Submission contract

The existing form collects quantity, name, email, and an optional message. The server resolves the submitted Product ID against the canonical repository. The persisted identity is the canonical ID, and the application role can read back the receipt and payload fingerprint. The tracking reference confirms a durable record with status `new`.

- Invalid requests return `400`. Bodies over 24 KiB return `413`.
- Disabled or missing configuration, database failures, and uncertain commits return `503 INQUIRY_DELIVERY_UNAVAILABLE`. The app logs a fixed operational message on database failures. The migration suppresses statement and parameter logging for the application login and uses terse database errors.
- With persistence enabled, send a UUID v4 in the `Idempotency-Key` header and use JSON from the loopback origin. The product page keeps the key and original request in memory after a timeout or dialog dismissal. Reopen the form and choose **Retry original inquiry** to recover its reference. Choose **Start a new inquiry** to clear the form and create a separate request on the next submission. Reloading or leaving the product page clears the in-memory state.
- A confirmed insert returns `201` with `trackingReference`. The same key and normalized fields return `200` with that reference, including concurrent retries. A different normalized payload with that key returns `409`. Text is trimmed and normalized to NFC, and the fingerprint uses canonical product ID, quantity, name, email, and message.
- The development route allows 30 write attempts per minute per server process, with `429` and `Retry-After` when the limit is reached. Keep the development server bound to loopback.

## Verify with synthetic data

Run `node --test app/api/inquiries/route.test.cjs` from `apps/web`. To include the PostgreSQL tests, provide the migrated database's application URL in `INQUIRY_DATABASE_URL` and its administrator URL in `INQUIRY_TEST_ADMIN_URL` in the test process only. The integration suite is restricted to the loopback `siemiran_inquiry_test` database and temporarily revokes one write privilege. It exercises rollback and retry after a failed write, replay after a discarded response, concurrent submissions, conflicts, and the application role's grants.

Open `/products/6es7211-1ae40-0xb0` and `/en/products/6es7211-1ae40-0xb0`. Use a fictional name and message in each language, quantity 2, and an `example.invalid` email. Check validation, the localized failure with preserved fields, and the localized saved confirmation with a reference. Use the local administrator to read back the synthetic record by its tracking reference after PostgreSQL restarts.

For the dialog recovery regression, start the development server and run `node --test src/features/products/components/inquiry-recovery.test.cjs` from `apps/web`. Set `INQUIRY_E2E_BASE_URL` to the server's localhost URL and `INQUIRY_TEST_ADMIN_URL` to the isolated test database's administrator URL in the test process. Provide a locally available `playwright-core` module, optionally using `INQUIRY_E2E_PLAYWRIGHT_PATH` to point to a separate install. Use Playwright's installed Chromium or set `INQUIRY_E2E_CHROMIUM_PATH` to a local Chromium executable. The check withholds a committed response, closes and reopens the dialog, and verifies the original key, one row after retry, and a separate row after an explicit new inquiry in both locales. It also checks that a late response leaves the new form in place. Stop the local listeners when finished.

## Staff inquiry lookup

The `0002_create_staff_inquiry_lookup.sql` migration passed on a disposable PostgreSQL 18.7 cluster using a direct, non-superuser `CREATEROLE` login. Its `SECURITY DEFINER` function takes one tracking-reference UUID, returns eight columns, and fixes the search path to `pg_catalog, pg_temp`. The dedicated `NOLOGIN` owner has schema `USAGE` and column `SELECT` on those eight fields. The staff lookup login has schema `USAGE` and is the sole non-owner with function `EXECUTE`. The migration revokes the default `PUBLIC` execute grant.

After commit, the migration principal retains one control-plane membership in each new role with `ADMIN TRUE`, `SET FALSE`, and `INHERIT FALSE`. These memberships let it administer membership in both roles. The migration removes its temporary `SET ROLE` path to the owner and revokes the owner's temporary schema `CREATE` privilege before commit. Keep the migration principal separate from the runtime logins.

### Authorize a staff lookup

The server-only `lookupAuthorizedStaffInquiry` service asks a trusted, request-bound identity adapter to verify the session and required MFA. On each call with a verified session, the service checks current staff membership for that same identity before querying. It returns `unauthenticated` for a missing or insufficient session, `forbidden` for a non-member, or a sanitized `unavailable` if either identity operation fails. Authorized calls return the repository result unchanged.

The future adapter must verify the server-side session and required MFA assurance. Return `null` for a missing, invalid, or insufficient session. Read membership from the current directory using the verified subject, without using membership claims from the session or caching membership between requests. Throw when session verification or the directory is unavailable. The running application has no caller for the service.

Run `node --test src/features/products/lib/staff-inquiry-lookup.server.test.mjs` from `apps/web` to check the authorization order and verify that denied or unavailable requests make zero repository calls.

### Call the staff lookup repository

The server-only `lookupStaffInquiryByTrackingReference` method takes a dedicated PostgreSQL client connected as `siemiran_inquiry_lookup`. Call it through the authorization service so session, MFA, and current staff membership checks run first.

A canonical UUID goes to the lookup function in one parameterized query. A match returns `found` with exactly the eight approved fields. A miss returns `not_found`. A malformed reference returns `invalid_reference` before querying, and a query failure returns `database_error`. The repository emits no inquiry data in errors or logs.

### Roll back the lookup

Identify the grantor of the lookup roles' schema `USAGE` and the owner's column `SELECT` from `pg_namespace.nspacl` and `pg_attribute.attacl`. In the test, `lookup_migration_principal` issued all ten grants. Connect directly as the rollback administrator with `psql -v ON_ERROR_STOP=1` and use the recorded grantor's role name in `SET LOCAL ROLE`. `RESET ROLE` returns to the rollback administrator before the two roles are dropped.

```sql
BEGIN;
DROP FUNCTION siemiran_inquiry.lookup_by_tracking_reference(uuid) RESTRICT;

SET LOCAL ROLE lookup_migration_principal;
REVOKE SELECT (
  tracking_reference, product_id, quantity, contact_name, contact_email,
  message, created_at, status
) ON TABLE siemiran_inquiry.inquiries FROM siemiran_inquiry_lookup_owner;
REVOKE USAGE ON SCHEMA siemiran_inquiry
  FROM siemiran_inquiry_lookup_owner, siemiran_inquiry_lookup;
RESET ROLE;

DROP ROLE siemiran_inquiry_lookup, siemiran_inquiry_lookup_owner;
COMMIT;
```

The rollback runs in a single transaction and drops the function with `RESTRICT`. The PostgreSQL 18.7 check removed the function and both roles, preserved both synthetic inquiry rows, and kept the submission role's effective grants at baseline. The saved Keycloak pilot covers MFA, immediate staff membership revocation, and directory failure. [Keycloak staging pilot](KEYCLOAK_STAGING_PILOT.md)

### Verify managed PostgreSQL capabilities

- Confirm that the provider supports PostgreSQL 16+ role membership options and that the direct migration login can create both cluster roles, delegate schema `USAGE` and temporary `CREATE`, grant `SELECT` on the eight columns, and grant and remove the temporary `SET ROLE` path to the function owner.
- Confirm that the rollback administrator can drop the owner's function with `RESTRICT`, assume the schema and column grantor for the revokes, and drop both cluster roles after resetting to its own role.
- Check provider-supplied default privileges and role memberships, including residual `ADMIN` memberships, for unexpected effective access. Verify the migration and rollback on that service using synthetic data, including the staff lookup permissions and the submission role's baseline.

## Launch prerequisites

- Select and approve the production PostgreSQL provider and destination.
- Complete [managed-provider privilege and rollback verification](#verify-managed-postgresql-capabilities) before enabling staff lookup.
- Provide secure, authorized sales access to inquiry records.
- Validate backup and recovery with a restore drill.
