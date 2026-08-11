import "server-only";

import { getDatabasePool, hasDatabaseEnv, withTransaction } from "@/lib/db";

export type QuotaResult = {
  allowed: boolean;
  usageCount: number;
};

export type StoredReport = {
  created_at: string;
  details: string;
  id: string;
  reason: string;
  reviewed_at: string | null;
  reviewed_by: string | null;
  status: string;
};

export type ShortlistEntry = {
  slug: string;
  status: string;
};

type ShortlistKind = "country" | "university";

function shortlistTable(kind: ShortlistKind) {
  return kind === "country"
    ? "saved_country_shortlists"
    : "saved_university_shortlists";
}

function databaseNotReady() {
  return !hasDatabaseEnv() || !getDatabasePool();
}

export function hasHosteverPersistence() {
  return !databaseNotReady();
}

export async function recordAdvisorRequestWithQuota(input: {
  answer: string;
  citations: unknown;
  confidence: string;
  dailyCap: number;
  day: string;
  fingerprintKey: string;
  mode: string;
  profile: Record<string, unknown>;
  question: string;
  requestId: string;
}): Promise<QuotaResult> {
  return withTransaction(async (client) => {
    const usage = await client.query<{ count: number }>(
      `
        insert into advisor_usage (fingerprint_key, day, count, updated_at)
        values ($1, $2, 1, now())
        on conflict (fingerprint_key, day) do update
        set count = advisor_usage.count + 1,
            updated_at = now()
        where advisor_usage.count < $3
        returning count
      `,
      [input.fingerprintKey, input.day, input.dailyCap],
    );

    if (!usage.rows[0]) {
      const current = await client.query<{ count: number }>(
        `select count from advisor_usage where fingerprint_key = $1 and day = $2`,
        [input.fingerprintKey, input.day],
      );
      return {
        allowed: false,
        usageCount: current.rows[0]?.count ?? input.dailyCap,
      };
    }

    await client.query(
      `
        insert into advisor_requests
          (id, question, profile_json, answer, confidence, citations_json, mode, fingerprint_key)
        values ($1, $2, $3::jsonb, $4, $5, $6::jsonb, $7, $8)
      `,
      [
        input.requestId,
        input.question,
        JSON.stringify(input.profile),
        input.answer,
        input.confidence,
        JSON.stringify(input.citations),
        input.mode,
        input.fingerprintKey,
      ],
    );

    return { allowed: true, usageCount: usage.rows[0].count };
  });
}

export async function recordReportWithQuota(input: {
  dailyCap: number;
  day: string;
  details: string;
  fingerprintKey: string;
  reason: string;
  reportId: string;
}): Promise<QuotaResult> {
  return withTransaction(async (client) => {
    const usage = await client.query<{ count: number }>(
      `
        insert into report_usage (fingerprint_key, day, count, updated_at)
        values ($1, $2, 1, now())
        on conflict (fingerprint_key, day) do update
        set count = report_usage.count + 1,
            updated_at = now()
        where report_usage.count < $3
        returning count
      `,
      [input.fingerprintKey, input.day, input.dailyCap],
    );

    if (!usage.rows[0]) {
      const current = await client.query<{ count: number }>(
        `select count from report_usage where fingerprint_key = $1 and day = $2`,
        [input.fingerprintKey, input.day],
      );
      return {
        allowed: false,
        usageCount: current.rows[0]?.count ?? input.dailyCap,
      };
    }

    await client.query(
      `
        insert into reports (id, reason, details, status, fingerprint_key)
        values ($1, $2, $3, 'pending', $4)
      `,
      [input.reportId, input.reason, input.details, input.fingerprintKey],
    );

    return { allowed: true, usageCount: usage.rows[0].count };
  });
}

export async function listStoredReports(limit = 100) {
  const pool = getDatabasePool();

  if (!pool) {
    return null;
  }

  const result = await pool.query<StoredReport>(
    `
      select id, reason, details, status, created_at, reviewed_at, reviewed_by
      from reports
      order by created_at desc
      limit $1
    `,
    [Math.min(Math.max(limit, 1), 500)],
  );

  return result.rows;
}

export async function listModerationQueue(limit = 100) {
  const pool = getDatabasePool();

  if (!pool) {
    return null;
  }

  const result = await pool.query<
    Pick<StoredReport, "id" | "reason" | "status" | "created_at" | "reviewed_at" | "reviewed_by">
  >(
    `
      select id, reason, status, created_at, reviewed_at, reviewed_by
      from reports
      order by created_at desc
      limit $1
    `,
    [Math.min(Math.max(limit, 1), 500)],
  );

  return result.rows;
}

export async function moderateReport(input: {
  reportId: string;
  reviewer: string;
  status: "pending" | "reviewing" | "resolved" | "dismissed";
}) {
  return withTransaction(async (client) => {
    const current = await client.query<{ status: StoredReport["status"] }>(
      `select status from reports where id = $1 for update`,
      [input.reportId],
    );
    const previousStatus = current.rows[0]?.status;

    if (!previousStatus) {
      return null;
    }

    const validTransition =
      (previousStatus === "pending" &&
        ["reviewing", "dismissed"].includes(input.status)) ||
      (previousStatus === "reviewing" &&
        ["pending", "resolved", "dismissed"].includes(input.status)) ||
      (["resolved", "dismissed"].includes(previousStatus) &&
        input.status === "pending");

    if (!validTransition) {
      throw new Error("invalid report status transition");
    }

    const updated = await client.query<
      Pick<StoredReport, "id" | "status" | "reviewed_at" | "reviewed_by">
    >(
      `
        update reports
        set status = $2,
            reviewed_at = case when $2 = 'pending' then null else now() end,
            reviewed_by = case when $2 = 'pending' then null else $3 end
        where id = $1
        returning id, status, reviewed_at, reviewed_by
      `,
      [input.reportId, input.status, input.reviewer.trim()],
    );

    await client.query(
      `
        insert into report_moderation_events
          (report_id, from_status, to_status, reviewer)
        values ($1, $2, $3, $4)
      `,
      [input.reportId, previousStatus, input.status, input.reviewer.trim()],
    );

    return updated.rows[0] ?? null;
  });
}

export async function readShortlist(
  userId: string,
  kind: ShortlistKind,
  limit: number,
) {
  const pool = getDatabasePool();

  if (!pool) {
    return null;
  }

  const table = shortlistTable(kind);
  const result = await pool.query<ShortlistEntry>(
    `
      select slug, status
      from ${table}
      where user_id = $1
      order by updated_at desc
      limit $2
    `,
    [userId, Math.min(Math.max(limit, 1), 100)],
  );

  return result.rows;
}

export async function replaceShortlist(
  userId: string,
  kind: ShortlistKind,
  entries: ShortlistEntry[],
) {
  return withTransaction(async (client) => {
    const table = shortlistTable(kind);
    await client.query(`delete from ${table} where user_id = $1`, [userId]);

    for (const entry of entries) {
      await client.query(
        `
          insert into ${table} (user_id, slug, status, updated_at)
          values ($1, $2, $3, now())
        `,
        [userId, entry.slug, entry.status],
      );
    }

    return entries;
  });
}
