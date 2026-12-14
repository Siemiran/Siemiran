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

## Launch prerequisites

- Select and approve the production PostgreSQL provider and destination.
- Provide secure, authorized sales access to inquiry records.
- Validate backup and recovery with a restore drill.
