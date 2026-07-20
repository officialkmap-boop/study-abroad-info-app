import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

import nextConfig from "../next.config";

test("production responses receive baseline browser protection headers", async () => {
  assert.ok(nextConfig.headers);

  const rules = await nextConfig.headers();
  const allPaths = rules.find((rule) => rule.source === "/:path*");
  const headers = new Map(allPaths?.headers.map((header) => [header.key, header.value]));

  assert.equal(headers.get("X-Content-Type-Options"), "nosniff");
  assert.equal(headers.get("X-Frame-Options"), "DENY");
  assert.equal(headers.get("Referrer-Policy"), "strict-origin-when-cross-origin");
  assert.equal(
    headers.get("Permissions-Policy"),
    "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  );
  assert.equal(headers.get("Strict-Transport-Security"), "max-age=31536000");
  assert.equal(headers.get("Cross-Origin-Opener-Policy"), "same-origin");
  assert.equal(headers.get("Cross-Origin-Resource-Policy"), "same-origin");
  assert.equal(
    headers.get("Content-Security-Policy"),
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; frame-src 'none'; upgrade-insecure-requests",
  );
});

test("Sites packaging keeps session refresh in the Edge middleware convention", () => {
  const projectRoot = process.cwd();
  const middleware = readFileSync(path.join(projectRoot, "middleware.ts"), "utf8");

  assert.equal(existsSync(path.join(projectRoot, "proxy.ts")), false);
  assert.match(middleware, /export async function middleware/);
  assert.match(middleware, /createServerClient/);
  assert.match(middleware, /await supabase\.auth\.getUser\(\)/);
});
