import assert from "node:assert/strict";
import test from "node:test";
import { readBoundedJsonBody, readBoundedText } from "@/lib/user-input";

test("readBoundedText trims accepted user text", () => {
  assert.equal(readBoundedText("  Study in Germany?  ", 80), "Study in Germany?");
});

test("readBoundedText rejects blank, non-string, and oversized input", () => {
  assert.equal(readBoundedText("   ", 80), null);
  assert.equal(readBoundedText({ question: "Germany" }, 80), null);
  assert.equal(readBoundedText("a".repeat(81), 80), null);
});

test("readBoundedJsonBody rejects an oversized body before parsing", async () => {
  const result = await readBoundedJsonBody(
    new Request("https://studyjatra.example/api/advisor", {
      body: JSON.stringify({ question: "a".repeat(100) }),
      headers: { "content-type": "application/json" },
      method: "POST",
    }),
    40,
  );

  assert.deepEqual(result, { ok: false, reason: "too-large" });
});

test("readBoundedJsonBody accepts small valid JSON and rejects invalid JSON", async () => {
  const accepted = await readBoundedJsonBody(
    new Request("https://studyjatra.example/api/advisor", {
      body: JSON.stringify({ question: "Study in Canada?" }),
      headers: { "content-type": "application/json" },
      method: "POST",
    }),
    1_000,
  );
  const rejected = await readBoundedJsonBody(
    new Request("https://studyjatra.example/api/advisor", {
      body: "not-json",
      headers: { "content-type": "application/json" },
      method: "POST",
    }),
    1_000,
  );

  assert.deepEqual(accepted, { ok: true, value: { question: "Study in Canada?" } });
  assert.deepEqual(rejected, { ok: false, reason: "invalid-json" });
});

test("readBoundedJsonBody rejects JSON sent with a simple-request content type", async () => {
  const result = await readBoundedJsonBody(
    new Request("https://studyjatra.example/api/report", {
      body: JSON.stringify({ reason: "Outdated information" }),
      headers: { "content-type": "text/plain" },
      method: "POST",
    }),
    1_000,
  );

  assert.deepEqual(result, {
    ok: false,
    reason: "unsupported-media-type",
  });
});
