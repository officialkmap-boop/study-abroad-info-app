import assert from "node:assert/strict";
import test from "node:test";

import { POST } from "@/app/api/locale/route";
import { LOCALE_COOKIE_NAME } from "@/lib/locale";

function localeRequest(body: string, contentType = "application/json") {
  return new Request("https://studyjatra.example/api/locale", {
    body,
    headers: { "content-type": contentType },
    method: "POST",
  });
}

test("locale route accepts a supported locale and sets the locale cookie", async () => {
  const response = await POST(localeRequest(JSON.stringify({ locale: "bn" })));

  assert.equal(response.status, 200);
  assert.match(response.headers.get("set-cookie") ?? "", new RegExp(`${LOCALE_COOKIE_NAME}=bn`));
});

test("locale route rejects invalid JSON and oversized requests", async () => {
  const invalidJson = await POST(localeRequest("{"));
  const oversized = await POST(
    localeRequest(JSON.stringify({ locale: "bn", padding: "a".repeat(600) })),
  );

  assert.equal(invalidJson.status, 400);
  assert.equal(oversized.status, 413);
});

test("locale route rejects non-JSON media types", async () => {
  const response = await POST(
    localeRequest(JSON.stringify({ locale: "bn" }), "text/plain"),
  );

  assert.equal(response.status, 415);
});
