"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  getReportModerationActions,
  type ReportModerationStatus,
} from "@/lib/report-moderation";

type AdminReportControlsProps = {
  reportId: string;
  status: string;
};

export function AdminReportControls({
  reportId,
  status,
}: AdminReportControlsProps) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const actions = getReportModerationActions(status);

  const updateStatus = (nextStatus: ReportModerationStatus) => {
    setMessage(null);
    startTransition(() => {
      void (async () => {
        try {
          const response = await fetch(`/api/admin/reports/${encodeURIComponent(reportId)}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: nextStatus }),
          });
          const payload = (await response.json()) as { message?: string };

          if (!response.ok) {
            throw new Error(payload.message ?? "The report status could not be updated.");
          }

          setMessage(payload.message ?? "Report status updated.");
          router.refresh();
        } catch (error) {
          setMessage(
            error instanceof Error
              ? error.message
              : "The report status could not be updated.",
          );
        }
      })();
    });
  };

  if (!actions.length) {
    return (
      <p className="mt-4 text-sm text-[var(--danger)]">
        This report has an unsupported status and cannot be changed here.
      </p>
    );
  }

  return (
    <div className="mt-5">
      <div className="flex flex-wrap gap-2">
        {actions.map((action) => (
          <button
            key={action.status}
            type="button"
            disabled={isPending}
            onClick={() => updateStatus(action.status)}
            className="cta-secondary cta-sm disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "Updating..." : action.label}
          </button>
        ))}
      </div>
      {message ? (
        <p aria-live="polite" className="mt-3 text-sm text-[var(--muted)]">
          {message}
        </p>
      ) : null}
    </div>
  );
}
