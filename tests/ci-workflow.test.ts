import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

test("pull requests run the complete launch verification gate", () => {
  const workflow = readFileSync(
    path.join(process.cwd(), ".github/workflows/ci.yml"),
    "utf8",
  );

  assert.match(workflow, /pull_request:/);
  assert.match(workflow, /permissions:\s*\n\s*contents: read/);
  assert.match(workflow, /run: npm ci/);
  assert.match(workflow, /run: npm test/);
  assert.match(workflow, /run: npm run lint/);
  assert.match(workflow, /run: npm run build/);
  assert.match(workflow, /run: npm run smoke:production-routes/);
});

test("Hostever is the single production release owner", () => {
  const workflow = readFileSync(
    path.join(process.cwd(), ".github/workflows/hostever-production.yml"),
    "utf8",
  );
  const deployer = readFileSync(
    path.join(process.cwd(), "scripts/deploy/hostever.sh"),
    "utf8",
  );

  assert.match(workflow, /postgres:16-alpine/);
  assert.match(workflow, /run: npm run db:migrate/);
  assert.match(workflow, /run: npm test/);
  assert.match(workflow, /run: npm run build:release/);
  assert.match(workflow, /npm run audit:prod/);
  assert.match(workflow, /studyjatra\.bandb\.academy\/api\/health/);
  assert.match(workflow, /cancel-in-progress: false/);
  assert.match(workflow, /HOSTEVER_REMOTE_ROOT/);
  assert.match(workflow, /\^\/home\/\[A-Za-z0-9\._-\]\+\/studyjatra\$/);
  assert.match(deployer, /flock -n/);
  assert.match(deployer, /sha256sum/);
  assert.match(deployer, /scripts\/db\/backup\.mjs/);
  assert.match(deployer, /scripts\/db\/migrate\.mjs/);
  assert.match(deployer, /exact_health/);
  assert.match(deployer, /rollback/);
  assert.match(deployer, /wait_for_app/);
  assert.match(deployer, /for attempt in \$\(seq 1 30\)/);
  assert.match(deployer, /wait_for_app\(\)\{[^\n]*wake_app/);
  assert.match(deployer, /SELECTOR_BIN" restart/);
  assert.match(deployer, /Passenger app process group/);
  assert.doesNotMatch(deployer, /wait_for_one/);
  assert.match(deployer, /REMOTE_ROOT/);
  assert.doesNotMatch(deployer, /\/home\/ACCOUNT/);
});
