import assert from "node:assert/strict";
import test from "node:test";

import { consumeDailyLimit } from "../lib/daily-rate-limit";

test("daily rate limit rejects attempts after the configured cap", () => {
  const usage = new Map();

  assert.deepEqual(consumeDailyLimit(usage, "student", "2026-07-19", 2), {
    allowed: true,
    remaining: 1,
  });
  assert.deepEqual(consumeDailyLimit(usage, "student", "2026-07-19", 2), {
    allowed: true,
    remaining: 0,
  });
  assert.deepEqual(consumeDailyLimit(usage, "student", "2026-07-19", 2), {
    allowed: false,
    remaining: 0,
  });
});

test("daily rate limit resets when the Dhaka day changes", () => {
  const usage = new Map();

  consumeDailyLimit(usage, "student", "2026-07-19", 1);

  assert.deepEqual(consumeDailyLimit(usage, "student", "2026-07-20", 1), {
    allowed: true,
    remaining: 0,
  });
});
