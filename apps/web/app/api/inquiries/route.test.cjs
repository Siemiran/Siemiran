/* eslint-disable @typescript-eslint/no-require-imports -- Load the TypeScript route with the repository's in-memory verification pattern. */
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const Module = require("node:module");
const path = require("node:path");
const { test } = require("node:test");
const ts = require("typescript");

const sourceRoot = path.resolve(__dirname, "../../../src");
const resolveFilename = Module._resolveFilename;
const loadTypeScript = require.extensions[".ts"];
let POST;

try {
  Module._resolveFilename = function (request, ...args) {
    const resolvedRequest = request.startsWith("@/")
      ? path.join(sourceRoot, request.slice(2))
      : request;
    return resolveFilename.call(this, resolvedRequest, ...args);
  };
  require.extensions[".ts"] = (module, filename) => {
    const { outputText } = ts.transpileModule(readFileSync(filename, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS },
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

function postInquiry(body) {
  return POST(
    new Request("http://localhost/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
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
