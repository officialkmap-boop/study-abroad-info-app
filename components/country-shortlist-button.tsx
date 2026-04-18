"use client";

import { useEffect, useState } from "react";
import {
  buildCountryShortlist,
  COUNTRY_SHORTLIST_EVENT,
  COUNTRY_SHORTLIST_KEY,
  parseCountryShortlistEntries,
} from "@/lib/country-shortlist";

type CountryShortlistButtonProps = {
  slug: string;
  compact?: boolean;
};

function readSavedSlugs() {
  return parseCountryShortlistEntries(
    window.localStorage.getItem(COUNTRY_SHORTLIST_KEY),
  );
}

export function CountryShortlistButton({
  slug,
  compact = false,
}: CountryShortlistButtonProps) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => {
      setSaved(readSavedSlugs().some((item) => item.slug === slug));
    };

    sync();
    window.addEventListener(COUNTRY_SHORTLIST_EVENT, sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener(COUNTRY_SHORTLIST_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [slug]);

  const toggleSaved = () => {
    const current = readSavedSlugs();
    const next = buildCountryShortlist(
      current,
      slug,
      current.some((item) => item.slug === slug) ? "remove" : "add",
    );

    window.localStorage.setItem(COUNTRY_SHORTLIST_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(COUNTRY_SHORTLIST_EVENT));
    setSaved(next.some((item) => item.slug === slug));
  };

  return (
    <button
      type="button"
      onClick={toggleSaved}
      className={saved ? "cta-saved" : compact ? "cta-secondary cta-sm" : "cta-secondary"}
    >
      {saved ? "Saved country" : "Save country"}
    </button>
  );
}
