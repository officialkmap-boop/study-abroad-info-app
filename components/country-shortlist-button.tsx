"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/locale";
import { getMainCopy } from "@/lib/main-copy";
import {
  buildCountryShortlist,
  COUNTRY_SHORTLIST_EVENT,
  COUNTRY_SHORTLIST_KEY,
  parseCountryShortlistEntries,
} from "@/lib/country-shortlist";
import { syncCountryShortlist } from "@/lib/shortlist-sync";

type CountryShortlistButtonProps = {
  slug: string;
  compact?: boolean;
  locale?: Locale;
};

function readSavedSlugs() {
  return parseCountryShortlistEntries(
    window.localStorage.getItem(COUNTRY_SHORTLIST_KEY),
  );
}

function writeEntries(entries: ReturnType<typeof readSavedSlugs>) {
  window.localStorage.setItem(COUNTRY_SHORTLIST_KEY, JSON.stringify(entries));
  window.dispatchEvent(new Event(COUNTRY_SHORTLIST_EVENT));
}

export function CountryShortlistButton({
  slug,
  compact = false,
  locale = "en",
}: CountryShortlistButtonProps) {
  const [saved, setSaved] = useState(false);
  const copy = getMainCopy(locale);

  useEffect(() => {
    const sync = () => {
      setSaved(readSavedSlugs().some((item) => item.slug === slug));
    };

    sync();
    void (async () => {
      const result = await syncCountryShortlist(readSavedSlugs());
      if (result.authenticated && result.synced) {
        writeEntries(result.entries);
      }
    })();
    window.addEventListener(COUNTRY_SHORTLIST_EVENT, sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener(COUNTRY_SHORTLIST_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [slug]);

  const toggleSaved = async () => {
    const current = readSavedSlugs();
    const next = buildCountryShortlist(
      current,
      slug,
      current.some((item) => item.slug === slug) ? "remove" : "add",
    );

    writeEntries(next);
    setSaved(next.some((item) => item.slug === slug));

    const result = await syncCountryShortlist(next, "replace");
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
      {saved ? copy.common.savedCountry : copy.common.saveCountry}
    </button>
  );
}
