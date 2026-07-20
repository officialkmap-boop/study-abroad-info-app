import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("Sites packaging preserves OpenNext Node compatibility", async () => {
  const [packageJson, runtimeBridge, wranglerConfig] = await Promise.all([
    readFile("package.json", "utf8"),
    readFile("scripts/prepare-sites-runtime.mjs", "utf8"),
    readFile("wrangler.jsonc", "utf8"),
  ]);

  assert.match(packageJson, /"build:sites"/);
  assert.match(packageJson, /prepare-sites-runtime\.mjs/);
  assert.match(runtimeBridge, /StudyJatra Sites Node built-in bridge/);
  assert.match(runtimeBridge, /Unsupported runtime require/);
  assert.match(runtimeBridge, /dist\/server\/open-next/);
  assert.match(runtimeBridge, /dist\/.openai\/hosting.json/);
  assert.match(runtimeBridge, /dist\/server\/index.js/);
  assert.match(wranglerConfig, /"main": "\.open-next\/worker\.js"/);
  assert.match(wranglerConfig, /"nodejs_compat"/);
});
