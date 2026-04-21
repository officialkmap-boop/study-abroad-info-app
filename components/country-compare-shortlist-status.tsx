"use client";

import { useEffect, useMemo, useState } from "react";
import {
  countryShortlistStatusOptions,
  COUNTRY_SHORTLIST_EVENT,
  COUNTRY_SHORTLIST_KEY,
  parseCountryShortlistEntries,
} from "@/lib/country-shortlist";
import { syncCountryShortlist } from "@/lib/shortlist-sync";

type CountryCompareShortlistStatusProps = {
  mode?: "summary" | "card";
  slug: string;
  slugs?: string[];
};

function readEntries() {
  return parseCountryShortlistEntries(
    window.localStorage.getItem(COUNTRY_SHORTLIST_KEY),
  );
}

export function CountryCompareShortlistStatus({
  mode = "card",
  slug,
  slugs = [],
}: CountryCompareShortlistStatusProps) {
  const [entries, setEntries] = useState<ReturnType<typeof readEntries>>([]);

  useEffect(() => {
    const sync = () => {
      setEntries(readEntries());
    };

    sync();
    void (async () => {
      const result = await syncCountryShortlist(readEntries());
      if (result.authenticated && result.synced) {
        window.localStorage.setItem(COUNTRY_SHORTLIST_KEY, JSON.stringify(result.entries));
        window.dispatchEvent(new Event(COUNTRY_SHORTLIST_EVENT));
        setEntries(result.entries);
      }
    })();
    window.addEventListener(COUNTRY_SHORTLIST_EVENT, sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener(COUNTRY_SHORTLIST_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const currentEntry = entries.find((item) => item.slug === slug);
  const comparedEntries = useMemo(
    () => entries.filter((item) => slugs.includes(item.slug)),
    [entries, slugs],
  );

  if (mode === "summary") {
    const seriousCount = comparedEntries.filter((item) => item.status === "serious").length;
    const backupCount = comparedEntries.filter((item) => item.status === "backup").length;
    const scholarshipCount = comparedEntries.filter(
      (item) => item.status === "scholarship-dependent",
    ).length;

    return (
      <div className="mt-5 rounded-[1.4rem] border border-[var(--line)] bg-white p-4 text-sm">
        <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
          Your saved shortlist read
        </p>
        {comparedEntries.length ? (
          <>
            <div className="mt-3 flex flex-wrap gap-2">
              {seriousCount ? (
                <span className="chip">{seriousCount} serious contenders</span>
              ) : null}
              {backupCount ? <span className="chip">{backupCount} backup options</span> : null}
              {scholarshipCount ? (
                <span className="chip">{scholarshipCount} need scholarship</span>
              ) : null}
            </div>
            <p className="mt-3 leading-7 text-[var(--foreground)]">
              Let your saved country status frame the debate: serious contenders
              should still look believable after cost, housing, work, and family
              explanation are all read together.
            </p>
          </>
        ) : (
          <p className="mt-3 leading-7 text-[var(--muted)]">
            None of these compared countries has a saved shortlist status yet, so
            this view is still acting as a clean first-cut filter.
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
          Not tagged in your saved country shortlist yet. Use this compare view to
          decide whether it deserves a real place there.
        </p>
      </div>
    );
  }

  const option =
    countryShortlistStatusOptions.find((item) => item.value === currentEntry.status) ??
    countryShortlistStatusOptions[0];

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
