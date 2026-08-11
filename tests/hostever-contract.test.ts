import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const root = process.cwd();

test("Hostever persistence contract has an immutable migration ledger and Better Auth tables", () => {
  const migration = readFileSync(
    path.join(root, "db/migrations/0001_hostever_foundation.sql"),
    "utf8",
  );
  const runner = readFileSync(path.join(root, "scripts/db/migrate.mjs"), "utf8");

  assert.match(migration, /create table if not exists "user"/i);
  assert.match(migration, /create table if not exists "session"/i);
  assert.match(migration, /create table if not exists account/i);
  assert.match(migration, /create table if not exists verification/i);
  assert.match(migration, /create table if not exists reports/i);
  assert.match(migration, /create table if not exists saved_country_shortlists/i);
  assert.match(runner, /schema_migrations/);
  assert.match(runner, /checksum drift detected/i);
  assert.match(runner, /begin/);
  assert.match(runner, /commit/);
});

test("production health is exact-release and database-aware", () => {
  const health = readFileSync(path.join(root, "app/api/health/route.ts"), "utf8");
  assert.match(health, /searchParams\.get\("release"\)/);
  assert.match(health, /select 1/);
  assert.match(health, /database: "ok"/);
  assert.match(health, /status: healthy \? "ok"/);
});
