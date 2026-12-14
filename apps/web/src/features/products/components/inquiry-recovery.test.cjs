/* eslint-disable @typescript-eslint/no-require-imports -- Load the optional browser harness when local integration settings are provided. */
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { setTimeout: delay } = require("node:timers/promises");
const { test } = require("node:test");
const en = require("../../../../messages/en.json");
const fa = require("../../../../messages/fa.json");

const productSlug = "6es7211-1ae40-0xb0";
const canonicalProductId = "siemens-s7-1200-cpu-211-1ae40";
const baseUrl = process.env.INQUIRY_E2E_BASE_URL;

test(
  "local inquiry recovery survives dialog dismissal in FA and EN",
  { skip: !baseUrl, timeout: 420_000 },
  async (t) => {
    const base = new URL(baseUrl);
    const adminUrl = new URL(process.env.INQUIRY_TEST_ADMIN_URL);
    assert.equal(base.protocol, "http:");
    assert.equal(base.hostname, "localhost");
    assert.equal(adminUrl.hostname, "127.0.0.1");
    assert.equal(adminUrl.pathname, "/siemiran_inquiry_test");

    const { default: postgres } = await import("postgres");
    const { chromium } = require(
      process.env.INQUIRY_E2E_PLAYWRIGHT_PATH || "playwright-core"
    );
    const sql = postgres(adminUrl.href, { max: 1 });
    const emails = [];
    let browser;
    const endpoint = new URL("/api/inquiries", base).href;
    const isPost = (request) =>
      request.url() === endpoint && request.method() === "POST";

    async function rowsFor(email) {
      return sql`
        SELECT tracking_reference, product_id FROM siemiran_inquiry.inquiries
        WHERE contact_email = ${email}
      `;
    }

    async function withHeldResponse(page, click, inspect) {
      const session = await page.context().newCDPSession(page);
      try {
        await session.send("Fetch.enable", {
          patterns: [{ urlPattern: endpoint, requestStage: "Response" }],
        });
        const paused = new Promise((resolve) =>
          session.once("Fetch.requestPaused", resolve)
        );
        const sent = page.waitForRequest(isPost);
        await click();
        const [request, event] = await Promise.all([
          sent,
          Promise.race([
            paused,
            delay(15_000, undefined, { ref: false }).then(() => {
              throw new Error("The submission response was not held");
            }),
          ]),
        ]);

        assert.equal(event.responseStatusCode, 201);
        await inspect(request, () => session.send("Fetch.disable"));
      } finally {
        await session.detach();
      }
    }

    async function submit(page, button) {
      const response = page.waitForResponse((response) =>
        isPost(response.request())
      );
      await button.click();
      return response;
    }

    try {
      browser = await chromium.launch({
        executablePath: process.env.INQUIRY_E2E_CHROMIUM_PATH,
        headless: true,
      });
      const invalid = await fetch(endpoint, { method: "POST", body: "{}" });
      assert.equal(invalid.status, 400);

      for (const [locale, messages] of [
        ["fa", fa],
        ["en", en],
      ]) {
        await t.test(locale, async () => {
          const copy = messages.Inquiry;
          const page = await browser.newPage();
          const email = `retry-${locale}-${randomUUID()}@example.invalid`;
          emails.push(email);
          const name = locale === "fa" ? "نام آزمایشی استعلام" : "Test Contact";
          const message =
            locale === "fa" ? "پیام آزمایشی استعلام" : "Test inquiry message";
          const form = page.locator(
            'section[aria-labelledby="product-inquiry-title"]'
          );
          const trigger = page
            .getByRole("button", {
              name: messages.Products.inquiry,
              exact: true,
            })
            .first();
          const send = form.getByRole("button", {
            name: copy.submit,
            exact: true,
          });
          const startNew = form.getByRole("button", {
            name: copy.startNew,
            exact: true,
          });

          async function openForm() {
            const field = form.locator("#inquiry-name");
            for (let attempt = 0; attempt < 8; attempt++) {
              if (await field.isVisible()) return;
              await trigger.click();
              try {
                await field.waitFor({ timeout: 3500 });
                return;
              } catch (error) {
                if (attempt === 7) throw error;
              }
            }
          }

          async function fill() {
            await form.locator("#inquiry-quantity").fill("2");
            await form.locator("#inquiry-name").fill(name);
            await form.locator("#inquiry-email").fill(email);
            await form.locator("#inquiry-message").fill(message);
          }

          try {
            const prefix = locale === "en" ? "/en" : "";
            const pageResponse = await page.goto(
              new URL(`${prefix}/products/${productSlug}`, base).href,
              { timeout: 240_000, waitUntil: "domcontentloaded" }
            );
            assert.equal(pageResponse.status(), 200);
            assert.equal(
              await page.locator("html").getAttribute("lang"),
              locale
            );
            await openForm();
            await fill();

            let originalKey;
            let originalBody;
            let originalReceipt;
            await withHeldResponse(
              page,
              () => send.click(),
              async (request, release) => {
                originalKey = request.headers()["idempotency-key"];
                originalBody = request.postData();
                assert.ok(originalKey);
                const rows = await rowsFor(email);
                assert.equal(rows.length, 1);
                assert.equal(rows[0].product_id, canonicalProductId);
                originalReceipt = rows[0].tracking_reference;

                await form
                  .getByText(copy.connectionError, { exact: true })
                  .waitFor();
                await release();
                await form
                  .getByRole("button", { name: copy.close, exact: true })
                  .click();
                await form.waitFor({ state: "detached" });
                await openForm();

                await form
                  .getByText(copy.uncertainSubmission, { exact: true })
                  .waitFor();
                assert.equal(
                  await form.locator("#inquiry-quantity").inputValue(),
                  "2"
                );
                assert.equal(
                  await form.locator("#inquiry-name").inputValue(),
                  name
                );
                assert.equal(
                  await form.locator("#inquiry-email").inputValue(),
                  email
                );
                assert.equal(
                  await form.locator("#inquiry-message").inputValue(),
                  message
                );
                assert.equal(
                  await form.locator("#inquiry-message").isEditable(),
                  false
                );
              }
            );

            const retry = await submit(
              page,
              form.getByRole("button", {
                name: copy.retryOriginal,
                exact: true,
              })
            );
            assert.equal(retry.status(), 200);
            assert.equal(
              retry.request().headers()["idempotency-key"],
              originalKey
            );
            assert.equal(retry.request().postData(), originalBody);
            assert.deepEqual(await retry.json(), {
              success: true,
              trackingReference: originalReceipt,
            });
            await form
              .getByRole("status")
              .getByText(originalReceipt, { exact: true })
              .waitFor();
            assert.equal((await rowsFor(email)).length, 1);

            await startNew.click();
            assert.equal(await form.locator("#inquiry-name").inputValue(), "");
            await fill();
            const separate = await submit(page, send);
            assert.equal(separate.status(), 201);
            assert.notEqual(
              separate.request().headers()["idempotency-key"],
              originalKey
            );
            assert.equal(separate.request().postData(), originalBody);
            const { trackingReference: separateReceipt } =
              await separate.json();
            assert.notEqual(separateReceipt, originalReceipt);
            await form
              .getByRole("status")
              .getByText(separateReceipt, { exact: true })
              .waitFor();
            assert.equal((await rowsFor(email)).length, 2);
            const storedContact = await page.evaluate(
              (address) =>
                [localStorage, sessionStorage].some((store) =>
                  Object.values(store).some((entry) => entry.includes(address))
                ),
              email
            );
            assert.equal(storedContact, false);

            if (locale === "en") {
              await startNew.click();
              await fill();
              await withHeldResponse(
                page,
                () => send.click(),
                async (request, release) => {
                  await startNew.click();
                  await form
                    .locator("#inquiry-message")
                    .fill("New draft after starting over");

                  const late = page.waitForResponse(
                    (response) =>
                      isPost(response.request()) &&
                      response.request().headers()["idempotency-key"] ===
                        request.headers()["idempotency-key"]
                  );
                  await release();
                  const response = await late;
                  assert.equal(response.status(), 201);
                  await response.json();
                  await page.evaluate(
                    () =>
                      new Promise((resolve) =>
                        requestAnimationFrame(() =>
                          requestAnimationFrame(resolve)
                        )
                      )
                  );

                  assert.equal(
                    await form.locator("#inquiry-message").inputValue(),
                    "New draft after starting over"
                  );
                  assert.equal(await form.getByRole("status").count(), 0);
                  assert.equal(await send.isEnabled(), true);
                }
              );
            }
          } finally {
            await page.close();
          }
        });
      }
    } finally {
      try {
        await browser?.close();
        if (emails.length) {
          await sql`
            DELETE FROM siemiran_inquiry.inquiries WHERE contact_email IN ${sql(emails)}
          `;
        }
      } finally {
        await sql.end();
      }
    }
  }
);
