import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { readPersistentQuotaResult } from "../lib/persistent-quota";

function readProjectFile(relativePath: string) {
  return readFileSync(path.join(process.cwd(), relativePath), "utf8");
}

test("advisor records quota and request in one Supabase transaction", () => {
  const advisorRoute = readProjectFile("app/api/advisor/route.ts");

  assert.match(
    advisorRoute,
    /\.rpc\(\s*"record_advisor_request_with_quota"/,
  );
  assert.match(advisorRoute, /p_daily_cap: DAILY_CAP/);
  assert.doesNotMatch(advisorRoute, /\.from\("advisor_usage"\)/);
  assert.match(advisorRoute, /No request was stored/);
});

test("reports are stored through an atomic persistent quota", () => {
  const reportRoute = readProjectFile("app/api/report/route.ts");

  assert.match(reportRoute, /\.rpc\(\s*"record_report_with_quota"/);
  assert.match(reportRoute, /p_daily_cap: DAILY_REPORT_CAP/);
  assert.doesNotMatch(reportRoute, /consumeDailyLimit/);
});

test("persistent quota responses fail closed when the database shape is invalid", () => {
  assert.deepEqual(readPersistentQuotaResult([{ allowed: true, usage_count: 2 }]), {
    allowed: true,
    usageCount: 2,
  });
  assert.deepEqual(readPersistentQuotaResult({ allowed: false, usage_count: 5 }), {
    allowed: false,
    usageCount: 5,
  });
  assert.equal(readPersistentQuotaResult([]), null);
  assert.equal(readPersistentQuotaResult({ allowed: "yes", usage_count: 1 }), null);
  assert.equal(readPersistentQuotaResult({ allowed: true, usage_count: -1 }), null);
  assert.equal(readPersistentQuotaResult({ allowed: true, usage_count: 1.5 }), null);
});

test("sensitive launch tables are private and persistence functions are service-only", () => {
  const migration = readProjectFile(
    "supabase/migrations/2026072001_private_atomic_submission_persistence.sql",
  );

  for (const table of ["reports", "advisor_usage", "advisor_requests", "report_usage"]) {
    assert.match(
      migration,
      new RegExp(`alter table public\\.${table} enable row level security`, "i"),
    );
  }

  assert.match(migration, /record_advisor_request_with_quota/i);
  assert.match(migration, /record_report_with_quota/i);
  assert.match(migration, /revoke all on function[\s\S]*from public/i);
  assert.match(migration, /grant execute on function[\s\S]*to service_role/i);
});

test("admin moderation reads stored reports instead of a seeded queue", () => {
  const adminCommunityPage = readProjectFile("app/admin/community/page.tsx");
  const adminOpsRoute = readProjectFile("app/api/admin/ops/route.ts");

  assert.match(adminCommunityPage, /getSupabaseAdminClient/);
  assert.match(adminCommunityPage, /\.from\("reports"\)/);
  assert.doesNotMatch(adminCommunityPage, /moderationQueue/);
  assert.match(adminOpsRoute, /getSupabaseAdminClient/);
  assert.match(adminOpsRoute, /\.from\("reports"\)/);
  assert.doesNotMatch(
    adminOpsRoute,
    /import[\s\S]*moderationQueue[\s\S]*from "@\/lib\/launch-ops"/,
  );
});

test("report form shows request failures instead of silently treating them as success", () => {
  const reportPage = readProjectFile("app/report/page.tsx");

  assert.match(reportPage, /if \(!response\.ok\)/);
  assert.match(reportPage, /catch \(submissionError\)/);
});
