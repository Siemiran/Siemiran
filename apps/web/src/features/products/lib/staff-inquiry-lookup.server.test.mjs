import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { mock, test } from "node:test";
import { compileFunction } from "node:vm";
import ts from "typescript";

const source = new URL("./staff-inquiry-lookup.server.ts", import.meta.url);
const { outputText } = ts.transpileModule(readFileSync(source, "utf8"), {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  },
});
const loadService = compileFunction(outputText, ["require", "exports"]);

const trackingReference = "00000000-0000-4000-8000-000000000001";
const verifiedIdentity = { subject: "test-staff-subject" };
const mfaSession = { identity: verifiedIdentity, meetsMfa: true };
const found = {
  kind: "found",
  inquiry: {
    trackingReference,
    productId: "test-product",
    quantity: 2,
    contactName: "Test Contact",
    contactEmail: "contact@example.invalid",
    message: null,
    createdAt: new Date("2026-01-01T00:00:00Z"),
    status: "new",
  },
};

function setup({
  session = mfaSession,
  verifySession = async () => (session?.meetsMfa ? session.identity : null),
  checkMembership = async () => true,
  repositoryResult = found,
} = {}) {
  const events = [];
  const identity = {
    verifySessionWithMfa: mock.fn(async () => {
      events.push("session");
      return verifySession();
    }),
    hasCurrentStaffMembership: mock.fn(async (verified) => {
      events.push("membership");
      return checkMembership(verified);
    }),
  };
  const repository = mock.fn(async () => {
    events.push("repository");
    return repositoryResult;
  });
  const staffDatabase = () =>
    assert.fail("A unit test must not query PostgreSQL");
  const exports = {};
  loadService((specifier) => {
    if (specifier === "server-only") {
      return {};
    }
    assert.equal(specifier, "../repository/staff-inquiry.repository");
    return { lookupStaffInquiryByTrackingReference: repository };
  }, exports);

  return {
    events,
    identity,
    repository,
    staffDatabase,
    lookup: (reference = trackingReference) =>
      exports.lookupAuthorizedStaffInquiry(identity, staffDatabase, reference),
  };
}

test("verifies session and membership before one authorized lookup", async () => {
  const { lookup, events, identity, repository, staffDatabase } = setup();
  assert.equal(await lookup(), found);
  assert.deepEqual(events, ["session", "membership", "repository"]);
  assert.equal(
    identity.hasCurrentStaffMembership.mock.calls[0].arguments[0],
    verifiedIdentity
  );
  assert.equal(repository.mock.callCount(), 1);
  assert.deepEqual(repository.mock.calls[0].arguments, [
    staffDatabase,
    trackingReference,
  ]);
});

for (const [description, session] of [
  ["missing session", null],
  ["insufficient MFA", { identity: verifiedIdentity, meetsMfa: false }],
]) {
  test(`${description} never reaches membership or the repository`, async () => {
    const { lookup, events, repository } = setup({ session });
    const untrustedInput = { trackingReference, mfa: true, staff: true };
    assert.deepEqual(await lookup(untrustedInput), { kind: "unauthenticated" });
    assert.deepEqual(events, ["session"]);
    assert.equal(repository.mock.callCount(), 0);
  });
}

test("denies a verified identity without current staff membership", async () => {
  const { lookup, events, repository } = setup({
    checkMembership: async () => false,
  });
  assert.deepEqual(await lookup(), { kind: "forbidden" });
  assert.deepEqual(events, ["session", "membership"]);
  assert.equal(repository.mock.callCount(), 0);
});

const unavailable = async () => {
  throw new Error("Private identity dependency detail");
};
for (const [description, dependency, expectedEvents] of [
  ["identity verification", "verifySession", ["session"]],
  ["directory", "checkMembership", ["session", "membership"]],
]) {
  test(`${description} failure returns a sanitized unavailable result`, async () => {
    const { lookup, events, repository } = setup({ [dependency]: unavailable });
    assert.deepEqual(await lookup(), { kind: "unavailable" });
    assert.deepEqual(events, expectedEvents);
    assert.equal(repository.mock.callCount(), 0);
  });
}

test("membership revocation blocks the next lookup in the same valid session", async () => {
  let isStaff = true;
  const { lookup, identity, events, repository } = setup({
    checkMembership: async () => isStaff,
  });
  assert.equal(await lookup(), found);
  assert.equal(repository.mock.callCount(), 1);

  isStaff = false;
  assert.deepEqual(await lookup(), { kind: "forbidden" });
  assert.equal(repository.mock.callCount(), 1);
  assert.equal(identity.verifySessionWithMfa.mock.callCount(), 2);
  assert.equal(identity.hasCurrentStaffMembership.mock.callCount(), 2);
  for (const {
    arguments: [verified],
  } of identity.hasCurrentStaffMembership.mock.calls) {
    assert.equal(verified, verifiedIdentity);
  }
  assert.deepEqual(events, [
    "session",
    "membership",
    "repository",
    "session",
    "membership",
  ]);
});

for (const [kind, reference] of [
  ["not_found", trackingReference],
  ["invalid_reference", "malformed"],
  ["database_error", trackingReference],
]) {
  test(`passes through the repository's ${kind} result after authorization`, async () => {
    const repositoryResult = { kind };
    const { lookup, repository } = setup({ repositoryResult });
    assert.equal(await lookup(reference), repositoryResult);
    assert.equal(repository.mock.callCount(), 1);
    assert.equal(repository.mock.calls[0].arguments[1], reference);
  });
}
