import { NextResponse } from "next/server";
import { isAdminEmail } from "@/lib/auth-admin";
import {
  readModeratedReportResult,
  reportModerationStatuses,
  type ReportModerationStatus,
} from "@/lib/report-moderation";
import { getSupabaseAdminClient } from "@/lib/supabase-admin";
import { hasSupabaseBrowserEnv } from "@/lib/supabase-config";
import { getSupabaseServerClient } from "@/lib/supabase-server";
import { readBoundedJsonBody, readBoundedText } from "@/lib/user-input";

type ModerationPayload = {
  status?: string;
};

const REQUEST_MAX_BYTES = 1_000;

function notFoundResponse() {
  return NextResponse.json({ message: "Not found." }, { status: 404 });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!hasSupabaseBrowserEnv()) {
    return notFoundResponse();
  }

  const sessionClient = await getSupabaseServerClient();
  const { data: authData, error: authError } =
    (await sessionClient?.auth.getUser()) ?? {
      data: { user: null },
      error: null,
    };
  const user = authData.user;

  if (authError || !user || !isAdminEmail(user.email)) {
    return notFoundResponse();
  }

  const body = await readBoundedJsonBody(request, REQUEST_MAX_BYTES);

  if (!body.ok) {
    return NextResponse.json(
      {
        message:
          body.reason === "too-large"
            ? "The moderation request is too large."
            : body.reason === "unsupported-media-type"
              ? "Send the moderation request as application/json."
              : "Send a valid JSON moderation request.",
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

  const payload = body.value as ModerationPayload | null;
  const status = readBoundedText(payload?.status, 20);
  const reportId = readBoundedText((await params).id, 100);

  if (
    !reportId ||
    !status ||
    !reportModerationStatuses.includes(status as ReportModerationStatus)
  ) {
    return NextResponse.json(
      { message: "Choose a valid report and moderation status." },
      { status: 400 },
    );
  }

  const adminClient = getSupabaseAdminClient();

  if (!adminClient) {
    return NextResponse.json(
      { message: "Moderation storage is unavailable." },
      { status: 503 },
    );
  }

  const { data, error } = await adminClient.rpc(
    "moderate_report",
    {
      p_report_id: reportId,
      p_reviewer: user.email?.trim().toLowerCase() ?? "",
      p_status: status,
    },
  );
  const result = readModeratedReportResult(data);

  if (error) {
    return NextResponse.json(
      { message: "The report status could not be stored." },
      { status: 503 },
    );
  }

  if (!result) {
    return notFoundResponse();
  }

  return NextResponse.json({
    report: result,
    message: `Report marked ${result.status}.`,
  });
}
