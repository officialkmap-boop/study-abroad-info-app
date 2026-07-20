import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  getReportModerationActions,
  readModeratedReportResult,
  reportModerationStatuses,
} from "../lib/report-moderation";

function readProjectFile(relativePath: string) {
  return readFileSync(path.join(process.cwd(), relativePath), "utf8");
}

test("report moderation exposes only deliberate status transitions", () => {
  assert.deepEqual(reportModerationStatuses, [
    "pending",
    "reviewing",
    "resolved",
    "dismissed",
  ]);
  assert.deepEqual(getReportModerationActions("pending"), [
    { label: "Start review", status: "reviewing" },
    { label: "Dismiss", status: "dismissed" },
  ]);
  assert.deepEqual(getReportModerationActions("reviewing"), [
    { label: "Resolve", status: "resolved" },
    { label: "Dismiss", status: "dismissed" },
    { label: "Return to pending", status: "pending" },
  ]);
  assert.deepEqual(getReportModerationActions("resolved"), [
    { label: "Reopen", status: "pending" },
  ]);
  assert.deepEqual(getReportModerationActions("unknown"), []);
});

test("the moderation mutation re-authorizes admins and records an audit trail", () => {
  const route = readProjectFile("app/api/admin/reports/[id]/route.ts");

  assert.match(route, /export async function PATCH/);
  assert.match(route, /getSupabaseServerClient/);
  assert.match(route, /isAdminEmail/);
  assert.match(route, /readBoundedJsonBody/);
  assert.match(route, /reportModerationStatuses\.includes/);
  assert.match(route, /\.rpc\(\s*"moderate_report"/);
  assert.match(route, /p_reviewer:/);
  assert.match(route, /readModeratedReportResult/);
});

test("moderation RPC results are accepted only with the expected private shape", () => {
  assert.deepEqual(
    readModeratedReportResult([
      {
        id: "report-1",
        status: "reviewing",
        reviewed_at: "2026-07-20T10:00:00.000Z",
        reviewed_by: "reviewer@example.com",
      },
    ]),
    {
      id: "report-1",
      status: "reviewing",
      reviewedAt: "2026-07-20T10:00:00.000Z",
      reviewedBy: "reviewer@example.com",
    },
  );
  assert.equal(readModeratedReportResult([]), null);
  assert.equal(
    readModeratedReportResult({
      id: "report-1",
      status: "published",
      reviewed_at: null,
      reviewed_by: null,
    }),
    null,
  );
  assert.equal(
    readModeratedReportResult({ id: "report-1", status: "pending" }),
    null,
  );
});

test("the moderation page provides controls without exposing report fingerprints", () => {
  const page = readProjectFile("app/admin/community/page.tsx");

  assert.match(page, /AdminReportControls/);
  assert.match(page, /reviewed_at/);
  assert.match(page, /reviewed_by/);
  assert.doesNotMatch(page, /fingerprint_key/);
});

test("the private report schema constrains statuses and stores reviewer metadata", () => {
  const migration = readProjectFile(
    "supabase/migrations/2026072001_private_atomic_submission_persistence.sql",
  );

  assert.match(migration, /add column if not exists reviewed_at/i);
  assert.match(migration, /add column if not exists reviewed_by/i);
  assert.match(migration, /reports_status_check/i);
  assert.match(migration, /pending'[\s\S]*reviewing'[\s\S]*resolved'[\s\S]*dismissed'/i);
  assert.match(migration, /reports_status_created_at_idx/i);
  assert.match(migration, /create table if not exists public\.report_moderation_events/i);
  assert.match(migration, /create or replace function public\.moderate_report/i);
  assert.match(migration, /p_status is null/i);
  assert.match(migration, /nullif\(btrim\(p_report_id\), ''\) is null/i);
  assert.match(migration, /select reports\.status[\s\S]*for update/i);
  assert.match(migration, /invalid report status transition/i);
  assert.match(
    migration,
    /v_previous_status = 'pending'[\s\S]*p_status in \('reviewing', 'dismissed'\)/i,
  );
  assert.match(migration, /insert into public\.report_moderation_events/i);
});
