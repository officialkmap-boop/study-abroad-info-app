"use client";

import { useEffect } from "react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Keep the browser console useful without exposing the original error to visitors.
    console.error("StudyJatra route error", error);
  }, [error]);

  return (
    <main className="page-shell flex min-h-[60vh] items-center py-12 md:py-20">
      <section className="reading-panel mx-auto max-w-2xl rounded-[2rem] p-7 text-center md:p-10">
        <span className="section-label">Temporary problem</span>
        <h1 className="display-copy mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
          This page could not load right now.
        </h1>
        <p className="mx-auto mt-5 max-w-xl leading-8 text-[var(--muted)]">
          Your shortlist and planning choices are not affected. Try again, or return
          to the Reality Check and continue from there.
        </p>
        {error.digest ? (
          <p className="mt-4 text-xs text-[var(--muted)]">
            Reference: {error.digest}
          </p>
        ) : null}
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={reset} className="cta-primary cta-sm">
            Try again
          </button>
          <a href="/reality-check" className="cta-secondary cta-sm">
            Open Reality Check
          </a>
        </div>
      </section>
    </main>
  );
}
