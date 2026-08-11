import { NextResponse } from "next/server";
import { getDhakaDay, getRequestFingerprint } from "@/lib/request-identity";
import { readPersistentQuotaResult } from "@/lib/persistent-quota";
import { reportReasons } from "@/lib/site-data";
import { getSupabaseAdminClient } from "@/lib/supabase-admin";
import { hasHosteverPersistence, recordReportWithQuota } from "@/lib/hostever-repository";
import { readBoundedJsonBody, readBoundedText } from "@/lib/user-input";

type ReportPayload = {
  reason?: string;
  details?: string;
};

const DAILY_REPORT_CAP = 5;
const REQUEST_MAX_BYTES = 12_000;

export async function POST(request: Request) {
  const body = await readBoundedJsonBody(request, REQUEST_MAX_BYTES);

  if (!body.ok) {
    return NextResponse.json(
      {
        message:
          body.reason === "too-large"
            ? "This report is too large. Keep the explanation concise."
            : body.reason === "unsupported-media-type"
              ? "Send the report as application/json."
            : "Send a valid JSON request body.",
      },
      {
        status:
          body.reason === "too-large"
            ? 413
            : body.reason === "unsupported-media-type"
              ? 415
              : 400,
      },
    );
  }

  const payload = body.value as ReportPayload | null;
  const reason = readBoundedText(payload?.reason, 80);
  const details = readBoundedText(payload?.details, 1600);
  const reportId = crypto.randomUUID();

  if (!reason || !reportReasons.includes(reason)) {
    return NextResponse.json(
      { message: "Choose a valid report reason before submitting." },
      { status: 400 },
    );
  }

  if (!details) {
    return NextResponse.json(
      { message: "Add an explanation of up to 1,600 characters so the review pass has something concrete to check." },
      { status: 400 },
    );
  }

  const supabase = getSupabaseAdminClient();
  const fingerprintKey = getRequestFingerprint(request);

  if (hasHosteverPersistence()) {
    try {
      const rateLimit = await recordReportWithQuota({
        dailyCap: DAILY_REPORT_CAP,
        day: getDhakaDay(),
        details,
        fingerprintKey,
        reason,
        reportId,
      });

      if (!rateLimit.allowed) {
        return NextResponse.json(
          { message: "You have reached the daily report limit for this device. Please try again tomorrow." },
          { status: 429 },
        );
      }

      return NextResponse.json({
        id: reportId,
        status: "pending",
        message: "Thanks. Your report was stored in the moderation inbox for review.",
      });
    } catch {
      return NextResponse.json(
        { message: "The report could not be stored. Please try again later." },
        { status: 503 },
      );
    }
  }

  if (!supabase) {
    return NextResponse.json(
      {
        message:
          "Reporting is not configured on this deployment, so no report was sent or stored.",
      },
      { status: 503 },
    );
  }

  const { data, error } = await supabase.rpc(
    "record_report_with_quota",
    {
      p_daily_cap: DAILY_REPORT_CAP,
      p_day: getDhakaDay(),
      p_details: details,
      p_fingerprint_key: fingerprintKey,
      p_reason: reason,
      p_report_id: reportId,
    },
  );
  const rateLimit = readPersistentQuotaResult(data);

  if (error || !rateLimit) {
    return NextResponse.json(
      { message: "The report could not be stored. Please try again later." },
      { status: 503 },
    );
  }

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        message: "You have reached the daily report limit for this device. Please try again tomorrow.",
      },
      { status: 429 },
    );
  }

  return NextResponse.json({
    id: reportId,
    status: "pending",
    message: "Thanks. Your report was stored in the moderation inbox for review.",
  });
}
