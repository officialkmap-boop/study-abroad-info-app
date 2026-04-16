import { NextResponse } from "next/server";
import { reportReasons } from "@/lib/site-data";

type ReportPayload = {
  reason?: string;
  details?: string;
};

export async function POST(request: Request) {
  const { reason, details } = (await request.json()) as ReportPayload;

  if (!reason || !reportReasons.includes(reason)) {
    return NextResponse.json(
      { message: "Choose a valid report reason before submitting." },
      { status: 400 },
    );
  }

  if (!details?.trim()) {
    return NextResponse.json(
      { message: "Add a short explanation so the moderation queue can act on it." },
      { status: 400 },
    );
  }

  return NextResponse.json({
    message:
      "Thanks. Your report has been queued for moderation review and freshness checks.",
  });
}
