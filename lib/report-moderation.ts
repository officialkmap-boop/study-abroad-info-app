export const reportModerationStatuses = [
  "pending",
  "reviewing",
  "resolved",
  "dismissed",
] as const;

export type ReportModerationStatus = (typeof reportModerationStatuses)[number];

export type ReportModerationAction = {
  label: string;
  status: ReportModerationStatus;
};

export type ModeratedReportResult = {
  id: string;
  reviewedAt: string | null;
  reviewedBy: string | null;
  status: ReportModerationStatus;
};

export function getReportModerationActions(
  status: string,
): ReportModerationAction[] {
  if (status === "pending") {
    return [
      { label: "Start review", status: "reviewing" },
      { label: "Dismiss", status: "dismissed" },
    ];
  }

  if (status === "reviewing") {
    return [
      { label: "Resolve", status: "resolved" },
      { label: "Dismiss", status: "dismissed" },
      { label: "Return to pending", status: "pending" },
    ];
  }

  if (status === "resolved" || status === "dismissed") {
    return [{ label: "Reopen", status: "pending" }];
  }

  return [];
}

export function readModeratedReportResult(
  value: unknown,
): ModeratedReportResult | null {
  const candidate = Array.isArray(value) ? value[0] : value;

  if (!candidate || typeof candidate !== "object") {
    return null;
  }

  const record = candidate as Record<string, unknown>;
  const status = record.status;

  if (
    typeof record.id !== "string" ||
    !reportModerationStatuses.includes(status as ReportModerationStatus) ||
    (record.reviewed_at !== null && typeof record.reviewed_at !== "string") ||
    (record.reviewed_by !== null && typeof record.reviewed_by !== "string")
  ) {
    return null;
  }

  return {
    id: record.id,
    reviewedAt: record.reviewed_at as string | null,
    reviewedBy: record.reviewed_by as string | null,
    status: status as ReportModerationStatus,
  };
}
