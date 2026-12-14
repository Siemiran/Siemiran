/* eslint-disable @typescript-eslint/no-require-imports -- Load the TypeScript route with the repository's in-memory verification pattern. */
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { readFileSync } = require("node:fs");
const Module = require("node:module");
const path = require("node:path");
const { test } = require("node:test");
const ts = require("typescript");

const sourceRoot = path.resolve(__dirname, "../../../src");
const resolveFilename = Module._resolveFilename;
const loadTypeScript = require.extensions[".ts"];
let POST;

process.env.NODE_ENV = "production";

try {
  Module._resolveFilename = function (request, ...args) {
    if (request === "server-only") {
      return resolveFilename.call(
        this,
        "next/dist/compiled/server-only/empty.js",
        ...args
      );
    }
    const resolvedRequest = request.startsWith("@/")
      ? path.join(sourceRoot, request.slice(2))
      : request;
    return resolveFilename.call(this, resolvedRequest, ...args);
  };
  require.extensions[".ts"] = (module, filename) => {
    const { outputText } = ts.transpileModule(readFileSync(filename, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
      },
      fileName: filename,
    });
    module._compile(outputText, filename);
  };
  ({ POST } = require("./route.ts"));
} finally {
  Module._resolveFilename = resolveFilename;
  if (loadTypeScript) {
    require.extensions[".ts"] = loadTypeScript;
  } else {
    delete require.extensions[".ts"];
  }
}

const validInput = {
  productId: "test-product",
  productTitle: "Test Product",
  partNumber: "TEST-001",
  quantity: 2,
  name: "Test Contact",
  email: "contact@example.invalid",
};

function postInquiry(body, idempotencyKey, extraHeaders) {
  const headers = new Headers({
    "Content-Type": "application/json",
    ...extraHeaders,
  });
  if (idempotencyKey) headers.set("Idempotency-Key", idempotencyKey);
  return POST(
    new Request("http://localhost/api/inquiries", {
      method: "POST",
      headers,
      body,
    })
  );
}

test("valid inquiries return 503 without acknowledging delivery or echoing data", async () => {
  const response = await postInquiry(JSON.stringify(validInput));

  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), {
    success: false,
    code: "INQUIRY_DELIVERY_UNAVAILABLE",
  });
});

test("numeric strings still pass quantity validation", async () => {
  const response = await postInquiry(
    JSON.stringify({ ...validInput, quantity: "2" })
  );

  assert.equal(response.status, 503);
});

test("invalid fields still return 400 with field errors", async () => {
  const response = await postInquiry(
    JSON.stringify({ ...validInput, quantity: 0, name: "", email: "invalid" })
  );

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    success: false,
    errors: {
      quantity: "Quantity must be at least 1.",
      name: "Name is required.",
      email: "Enter a valid email address.",
    },
  });
});

test("malformed JSON still returns 400", async () => {
  const response = await postInquiry("{");

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    success: false,
    message: "Invalid request.",
  });
});

test("requests over the byte limit return 413 without reflecting input", async () => {
  const response = await postInquiry(
    JSON.stringify({ message: "م".repeat(13_000) })
  );
  assert.equal(response.status, 413);
  assert.deepEqual(await response.json(), { success: false });
});

test("in-range quantity and bounded text are required", async () => {
  const response = await postInquiry(
    JSON.stringify({ ...validInput, quantity: true, message: "a".repeat(2001) })
  );

  assert.equal(response.status, 400);
  const { errors } = await response.json();
  assert.deepEqual(Object.keys(errors).sort(), ["message", "quantity"]);
});

test("production remains disabled with valid database settings", async () => {
  const previousFlag = process.env.INQUIRY_LOCAL_PERSISTENCE;
  const previousUrl = process.env.INQUIRY_DATABASE_URL;
  process.env.INQUIRY_LOCAL_PERSISTENCE = "1";
  process.env.INQUIRY_DATABASE_URL =
    previousUrl ||
    "postgres://siemiran_inquiry_app:synthetic@127.0.0.1/siemiran_inquiry_test";

  try {
    assert.equal(process.env.NODE_ENV, "production");
    const response = await postInquiry(
      JSON.stringify(validInput),
      randomUUID()
    );
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), {
      success: false,
      code: "INQUIRY_DELIVERY_UNAVAILABLE",
    });
  } finally {
    if (previousFlag === undefined)
      delete process.env.INQUIRY_LOCAL_PERSISTENCE;
    else process.env.INQUIRY_LOCAL_PERSISTENCE = previousFlag;
    if (previousUrl === undefined) delete process.env.INQUIRY_DATABASE_URL;
    else process.env.INQUIRY_DATABASE_URL = previousUrl;
  }
});

test(
  "local persistence uses the migrated PostgreSQL database",
  { skip: !process.env.INQUIRY_TEST_ADMIN_URL },
  async (t) => {
    const adminUrl = new URL(process.env.INQUIRY_TEST_ADMIN_URL);
    const appUrl = new URL(process.env.INQUIRY_DATABASE_URL);
    assert.equal(adminUrl.hostname, "127.0.0.1");
    assert.equal(adminUrl.pathname, "/siemiran_inquiry_test");
    assert.equal(adminUrl.host, appUrl.host);
    assert.equal(adminUrl.pathname, appUrl.pathname);

    const { default: postgres } = await import("postgres");
    const admin = postgres(adminUrl.href, { max: 1 });
    const app = postgres(appUrl.href, { max: 1 });
    const keys = [randomUUID(), randomUUID(), randomUUID()];
    const [replayKey, concurrentKey, failureKey] = keys;
    const input = {
      ...validInput,
      productId: "siemens-s7-1200-cpu-211-1ae40",
      productTitle: "Client-supplied title",
      partNumber: "Client-supplied part number",
      name: "  نام آزمایشی  ",
      email: "  contact@example.invalid  ",
      message: "  استعلام آزمایشی برای بررسی ثبت  ",
    };
    const previousFlag = process.env.INQUIRY_LOCAL_PERSISTENCE;
    process.env.NODE_ENV = "development";

    const submit = (key, payload = input, headers) =>
      postInquiry(JSON.stringify(payload), key, headers);

    t.after(async () => {
      process.env.NODE_ENV = "production";
      if (previousFlag === undefined)
        delete process.env.INQUIRY_LOCAL_PERSISTENCE;
      else process.env.INQUIRY_LOCAL_PERSISTENCE = previousFlag;
      await app.end();
      try {
        await admin`
          delete from siemiran_inquiry.inquiries where idempotency_key in ${admin(keys)}
        `;
      } finally {
        await admin.end();
      }
    });

    await t.test(
      "opt-in is required and cross-origin requests cannot write",
      async () => {
        delete process.env.INQUIRY_LOCAL_PERSISTENCE;
        assert.equal((await submit(replayKey)).status, 503);
        process.env.INQUIRY_LOCAL_PERSISTENCE = "1";

        const storedUrl = process.env.INQUIRY_DATABASE_URL;
        delete process.env.INQUIRY_DATABASE_URL;
        try {
          assert.equal((await submit(replayKey)).status, 503);
        } finally {
          process.env.INQUIRY_DATABASE_URL = storedUrl;
        }

        assert.equal(
          (
            await submit(replayKey, input, {
              Origin: "https://example.invalid",
            })
          ).status,
          403
        );
        assert.equal((await submit(undefined)).status, 400);
        assert.equal(
          (await submit(replayKey, { ...input, productId: "unknown-product" }))
            .status,
          400
        );
      }
    );

    await t.test(
      "lost-response retry returns the committed reference",
      async () => {
        const firstResponse = await submit(replayKey);
        assert.equal(firstResponse.status, 201);
        // Discard the response body as a client disconnect would.
        await firstResponse.body.cancel();

        const [stored] = await admin`
        select id, product_id, quantity, contact_name, contact_email, message,
               status, created_at, tracking_reference
        from siemiran_inquiry.inquiries where idempotency_key = ${replayKey}
      `;
        assert.ok(stored.id);
        assert.ok(stored.created_at instanceof Date);
        assert.equal(stored.product_id, input.productId);
        assert.equal(stored.quantity, 2);
        assert.equal(stored.contact_name, input.name.trim());
        assert.equal(stored.contact_email, input.email.trim());
        assert.equal(stored.message, input.message.trim());
        assert.equal(stored.status, "new");

        const replay = await submit(replayKey, {
          ...input,
          quantity: "2",
          name: input.name.trim(),
          email: input.email.trim(),
          productTitle: "Different client-provided title",
        });
        assert.equal(replay.status, 200);
        assert.deepEqual(await replay.json(), {
          success: true,
          trackingReference: stored.tracking_reference,
        });

        const changed = await submit(replayKey, {
          ...input,
          message: "changed",
        });
        assert.equal(changed.status, 409);
        assert.deepEqual(await changed.json(), {
          success: false,
          code: "INQUIRY_IDEMPOTENCY_CONFLICT",
        });
      }
    );

    await t.test(
      "concurrent matching retries create one record and one receipt",
      async () => {
        const responses = await Promise.all(
          Array.from({ length: 6 }, () => submit(concurrentKey))
        );
        assert.deepEqual(
          responses.map(({ status }) => status).sort(),
          [200, 200, 200, 200, 200, 201]
        );
        const receipts = await Promise.all(
          responses.map((response) => response.json())
        );
        assert.equal(
          new Set(receipts.map(({ trackingReference }) => trackingReference))
            .size,
          1
        );
        const rows = await admin`
        select tracking_reference from siemiran_inquiry.inquiries
        where idempotency_key = ${concurrentKey}
      `;
        assert.equal(rows.length, 1);
        assert.equal(rows[0].tracking_reference, receipts[0].trackingReference);
      }
    );

    await t.test(
      "a failed write is unavailable and leaves no record",
      async () => {
        await admin`
        revoke insert (message) on siemiran_inquiry.inquiries from siemiran_inquiry_app
      `;
        try {
          const response = await submit(failureKey);
          assert.equal(response.status, 503);
          assert.deepEqual(await response.json(), {
            success: false,
            code: "INQUIRY_DELIVERY_UNAVAILABLE",
          });
          const rows = await admin`
          select id from siemiran_inquiry.inquiries where idempotency_key = ${failureKey}
        `;
          assert.equal(rows.length, 0);
        } finally {
          await admin`
          grant insert (message) on siemiran_inquiry.inquiries to siemiran_inquiry_app
        `;
        }
        assert.equal((await submit(failureKey)).status, 201);
      }
    );

    await t.test(
      "the application role cannot read contact details or delete records",
      async () => {
        await assert.rejects(
          app`select contact_email from siemiran_inquiry.inquiries`,
          { code: "42501" }
        );
        await assert.rejects(app`delete from siemiran_inquiry.inquiries`, {
          code: "42501",
        });
      }
    );

    await t.test("the local rate limit caps repeated attempts", async () => {
      let response;
      for (let attempt = 0; attempt < 31; attempt++) {
        response = await submit(replayKey);
        if (response.status === 429) break;
        assert.equal(response.status, 200);
      }
      assert.equal(response.status, 429);
      assert.ok(Number(response.headers.get("retry-after")) > 0);
      assert.deepEqual(await response.json(), {
        success: false,
        code: "INQUIRY_RATE_LIMITED",
      });
    });
  }
);
