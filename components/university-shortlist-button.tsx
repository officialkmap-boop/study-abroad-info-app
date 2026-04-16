"use client";

import { useEffect, useState } from "react";
import {
  buildUniversityShortlist,
  parseUniversityShortlist,
  UNIVERSITY_SHORTLIST_EVENT,
  UNIVERSITY_SHORTLIST_KEY,
} from "@/lib/university-shortlist";

type UniversityShortlistButtonProps = {
  slug: string;
  compact?: boolean;
};

function readSavedSlugs() {
  return parseUniversityShortlist(window.localStorage.getItem(UNIVERSITY_SHORTLIST_KEY));
}

export function UniversityShortlistButton({
  slug,
  compact = false,
}: UniversityShortlistButtonProps) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => {
      setSaved(readSavedSlugs().includes(slug));
    };

    sync();
    window.addEventListener(UNIVERSITY_SHORTLIST_EVENT, sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener(UNIVERSITY_SHORTLIST_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [slug]);

  const toggleSaved = () => {
    const current = readSavedSlugs();
    const next = buildUniversityShortlist(
      current,
      slug,
      current.includes(slug) ? "remove" : "add",
    );

    window.localStorage.setItem(UNIVERSITY_SHORTLIST_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(UNIVERSITY_SHORTLIST_EVENT));
    setSaved(next.includes(slug));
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
