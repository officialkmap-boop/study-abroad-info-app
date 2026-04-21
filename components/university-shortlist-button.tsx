"use client";

import { useEffect, useState } from "react";
import {
  buildUniversityShortlist,
  parseUniversityShortlistEntries,
  UNIVERSITY_SHORTLIST_EVENT,
  UNIVERSITY_SHORTLIST_KEY,
} from "@/lib/university-shortlist";
import { syncUniversityShortlist } from "@/lib/shortlist-sync";

type UniversityShortlistButtonProps = {
  slug: string;
  compact?: boolean;
};

function readSavedSlugs() {
  return parseUniversityShortlistEntries(
    window.localStorage.getItem(UNIVERSITY_SHORTLIST_KEY),
  );
}

function writeEntries(entries: ReturnType<typeof readSavedSlugs>) {
  window.localStorage.setItem(UNIVERSITY_SHORTLIST_KEY, JSON.stringify(entries));
  window.dispatchEvent(new Event(UNIVERSITY_SHORTLIST_EVENT));
}

export function UniversityShortlistButton({
  slug,
  compact = false,
}: UniversityShortlistButtonProps) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => {
      setSaved(readSavedSlugs().some((item) => item.slug === slug));
    };

    sync();
    void (async () => {
      const result = await syncUniversityShortlist(readSavedSlugs());
      if (result.authenticated && result.synced) {
        writeEntries(result.entries);
      }
    })();
    window.addEventListener(UNIVERSITY_SHORTLIST_EVENT, sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener(UNIVERSITY_SHORTLIST_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [slug]);

  const toggleSaved = async () => {
    const current = readSavedSlugs();
    const next = buildUniversityShortlist(
      current,
      slug,
      current.some((item) => item.slug === slug) ? "remove" : "add",
    );

    writeEntries(next);
    setSaved(next.some((item) => item.slug === slug));

    const result = await syncUniversityShortlist(next);
    if (result.authenticated && result.synced) {
      writeEntries(result.entries);
      setSaved(result.entries.some((item) => item.slug === slug));
    }
  };

  return (
    <button
      type="button"
      onClick={toggleSaved}
      className={saved ? "cta-saved" : compact ? "cta-secondary cta-sm" : "cta-secondary"}
    >
      {saved ? "Saved to shortlist" : "Save to shortlist"}
    </button>
  );
}
