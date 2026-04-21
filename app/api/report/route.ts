import { NextResponse } from "next/server";
import { getRequestFingerprint } from "@/lib/request-identity";
import { reportReasons } from "@/lib/site-data";
import { getSupabaseAdminClient } from "@/lib/supabase-admin";

type ReportPayload = {
  reason?: string;
  details?: string;
};

export async function POST(request: Request) {
  const { reason, details } = (await request.json()) as ReportPayload;
  const reportId = crypto.randomUUID();

  if (!reason || !reportReasons.includes(reason)) {
    return NextResponse.json(
      { message: "Choose a valid report reason before submitting." },
      { status: 400 },
    );
  }

  if (!details?.trim()) {
    return NextResponse.json(
      { message: "Add a short explanation so the review pass has something concrete to check." },
      { status: 400 },
    );
  }

  const supabase = getSupabaseAdminClient();

  if (supabase) {
    const { error } = await supabase.from("reports").insert({
      id: reportId,
      reason,
      details: details.trim(),
      status: "pending",
      fingerprint_key: getRequestFingerprint(request),
    });

    if (!error) {
      return NextResponse.json({
        id: reportId,
        status: "pending",
        message:
          "Thanks. Your report was stored in the moderation inbox for review.",
      });
    }
  }

  return NextResponse.json({
    id: reportId,
    status: "preview",
    message:
      "Thanks. Your report was received in preview mode. Persistent moderation storage is not enabled on this deployment yet.",
  });
}
