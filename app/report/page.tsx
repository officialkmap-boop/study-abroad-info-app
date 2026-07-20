"use client";

import { useState, useTransition } from "react";
import { MotionReveal } from "@/components/motion-reveal";
import { reportReasons } from "@/lib/site-data";

export default function ReportPage() {
  const [reason, setReason] = useState(reportReasons[0]);
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const submit = () => {
    startTransition(() => {
      void (async () => {
        try {
          const response = await fetch("/api/report", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ reason, details }),
          });
          const payload = (await response.json()) as { message?: string };

          if (!response.ok) {
            throw new Error(payload.message ?? "The report could not be sent.");
          }

          setStatus(payload.message ?? "Thanks, your report was submitted.");
        } catch (submissionError) {
          setStatus(
            submissionError instanceof Error
              ? submissionError.message
              : "The report could not be sent. Please try again later.",
          );
        }
      })();
    });
  };

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="mx-auto max-w-3xl">
          <div data-motion-item data-motion-accent>
            <span className="section-label">Report</span>
            <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Report an issue with a fact, source note, or evidence summary.
            </h1>
            <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
              Use this form when something looks outdated, incorrect, misleading, or
              unsafe. Reports help us identify what needs another review pass.
            </p>
          </div>

          <div data-motion-item className="reading-panel mt-8 rounded-[2rem] p-6">
            <p className="mb-4 rounded-[1.2rem] border border-[var(--line)] bg-white px-4 py-3 text-sm leading-7 text-[var(--muted)]">
              Do not include passport details, financial account information, or
              other sensitive personal data. The form confirms whether a report was
              actually stored for moderation.
            </p>
            <label className="block space-y-2">
              <span className="text-sm font-semibold text-[var(--muted)]">
                Reason
              </span>
              <select
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                className="soft-field"
              >
                {reportReasons.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="mt-4 block space-y-2">
              <span className="text-sm font-semibold text-[var(--muted)]">
                Details
              </span>
              <textarea
                rows={6}
                value={details}
                onChange={(event) => setDetails(event.target.value)}
                maxLength={1600}
                className="soft-field"
              />
            </label>

            <button
              type="button"
              onClick={submit}
              disabled={isPending}
              className="cta-primary mt-6 disabled:opacity-70"
            >
              {isPending ? "Sending..." : "Submit report"}
            </button>

            {status ? (
              <p className="mt-4 text-sm text-[var(--muted)]">{status}</p>
            ) : null}
          </div>
        </div>
      </section>
    </MotionReveal>
  );
}
