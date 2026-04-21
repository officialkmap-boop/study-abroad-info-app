"use client";

import { useEffect, useMemo, useState } from "react";
import {
  parseUniversityShortlistEntries,
  UNIVERSITY_SHORTLIST_EVENT,
  UNIVERSITY_SHORTLIST_KEY,
  universityShortlistStatusOptions,
} from "@/lib/university-shortlist";
import { syncUniversityShortlist } from "@/lib/shortlist-sync";

type UniversityCompareShortlistStatusProps = {
  mode?: "summary" | "card";
  slug: string;
  slugs?: string[];
};

function readEntries() {
  return parseUniversityShortlistEntries(
    window.localStorage.getItem(UNIVERSITY_SHORTLIST_KEY),
  );
}

export function UniversityCompareShortlistStatus({
  mode = "card",
  slug,
  slugs = [],
}: UniversityCompareShortlistStatusProps) {
  const [entries, setEntries] = useState<ReturnType<typeof readEntries>>([]);

  useEffect(() => {
    const sync = () => {
      setEntries(readEntries());
    };

    sync();
    void (async () => {
      const result = await syncUniversityShortlist(readEntries());
      if (result.authenticated && result.synced) {
        window.localStorage.setItem(
          UNIVERSITY_SHORTLIST_KEY,
          JSON.stringify(result.entries),
        );
        window.dispatchEvent(new Event(UNIVERSITY_SHORTLIST_EVENT));
        setEntries(result.entries);
      }
    })();
    window.addEventListener(UNIVERSITY_SHORTLIST_EVENT, sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener(UNIVERSITY_SHORTLIST_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const currentEntry = entries.find((item) => item.slug === slug);

  const comparedEntries = useMemo(
    () => entries.filter((item) => slugs.includes(item.slug)),
    [entries, slugs],
  );

  if (mode === "summary") {
    const applyCount = comparedEntries.filter((item) => item.status === "apply").length;
    const researchCount = comparedEntries.filter(
      (item) => item.status === "research-more",
    ).length;
    const fundingCount = comparedEntries.filter(
      (item) => item.status === "funding-dependent",
    ).length;

    return (
      <div className="mt-5 rounded-[1.4rem] border border-[var(--line)] bg-white p-4 text-sm">
        <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
          Your saved shortlist read
        </p>
        {comparedEntries.length ? (
          <>
            <div className="mt-3 flex flex-wrap gap-2">
              {applyCount ? <span className="chip">{applyCount} marked apply</span> : null}
              {researchCount ? (
                <span className="chip">{researchCount} marked research more</span>
              ) : null}
              {fundingCount ? (
                <span className="chip">{fundingCount} marked needs funding</span>
              ) : null}
            </div>
            <p className="mt-3 leading-7 text-[var(--foreground)]">
              Use your saved status as a pressure test: active apply options should
              survive subject fit, cost, and work reality without needing optimistic
              assumptions.
            </p>
          </>
        ) : (
          <p className="mt-3 leading-7 text-[var(--muted)]">
            None of these compared universities has a saved shortlist status yet, so
            this view is still a clean first-pass comparison.
          </p>
        )}
      </div>
    );
  }

  if (!currentEntry) {
    return (
      <div className="rounded-[1.4rem] border border-[var(--line)] bg-white p-4">
        <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
          Saved shortlist note
        </p>
        <p className="mt-2 leading-7 text-[var(--muted)]">
          Not tagged in your saved shortlist yet. Save it only if this still feels
          real after the compare.
        </p>
      </div>
    );
  }

  const option =
    universityShortlistStatusOptions.find((item) => item.value === currentEntry.status) ??
    universityShortlistStatusOptions[0];

  return (
    <div className="rounded-[1.4rem] border border-[var(--line)] bg-[var(--brand-soft)] p-4">
      <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
        Saved shortlist note
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        <span className="chip">{option.label}</span>
      </div>
      <p className="mt-3 leading-7 text-[var(--foreground)]">{option.summary}</p>
    </div>
  );
}
