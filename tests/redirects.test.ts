import assert from "node:assert/strict";
import test from "node:test";
import { getSafeInternalPath } from "@/lib/redirects";

test("getSafeInternalPath permits application-relative redirects", () => {
  assert.equal(getSafeInternalPath("/shortlist?budget=2500000", "/"), "/shortlist?budget=2500000");
});

test("getSafeInternalPath rejects absolute, protocol-relative, and malformed redirects", () => {
  assert.equal(getSafeInternalPath("https://evil.example", "/shortlist"), "/shortlist");
  assert.equal(getSafeInternalPath("//evil.example", "/shortlist"), "/shortlist");
  assert.equal(getSafeInternalPath("shortlist", "/shortlist"), "/shortlist");
});
