"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CountryShortlistButton } from "@/components/country-shortlist-button";
import {
  getCountryTrackInsight,
  getFamilySummary,
  type PrioritySlug,
  type StudyLevel,
  type StudyTrackSlug,
} from "@/lib/decision-data";
import { type Locale } from "@/lib/locale";
import { getMainCopy } from "@/lib/main-copy";
import {
  countryShortlistStatusOptions,
  COUNTRY_SHORTLIST_EVENT,
  COUNTRY_SHORTLIST_KEY,
  parseCountryShortlistEntries,
  type CountryShortlistStatus,
  updateCountryShortlistStatus,
} from "@/lib/country-shortlist";
import { syncCountryShortlist } from "@/lib/shortlist-sync";
import type { DestinationProfile } from "@/lib/site-data";

type SavedCountryShortlistProps = {
  destinations: DestinationProfile[];
  budget: number;
  level: StudyLevel;
  locale?: Locale;
  priority: PrioritySlug;
  subject?: string;
  track: StudyTrackSlug;
};

function readSavedEntries() {
  return parseCountryShortlistEntries(
    window.localStorage.getItem(COUNTRY_SHORTLIST_KEY),
  );
}

function writeEntries(entries: ReturnType<typeof readSavedEntries>) {
  window.localStorage.setItem(COUNTRY_SHORTLIST_KEY, JSON.stringify(entries));
  window.dispatchEvent(new Event(COUNTRY_SHORTLIST_EVENT));
}

export function SavedCountryShortlist({
  destinations,
  budget,
  level,
  locale = "en",
  priority,
  subject,
  track,
}: SavedCountryShortlistProps) {
  const copy = getMainCopy(locale);
  const [savedEntries, setSavedEntries] = useState<ReturnType<typeof readSavedEntries>>([]);

  useEffect(() => {
    const sync = () => {
      setSavedEntries(readSavedEntries());
    };

    sync();
    void (async () => {
      const result = await syncCountryShortlist(readSavedEntries());
      if (result.authenticated && result.synced) {
        writeEntries(result.entries);
        setSavedEntries(result.entries);
      }
    })();
    window.addEventListener(COUNTRY_SHORTLIST_EVENT, sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener(COUNTRY_SHORTLIST_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const updateStatus = async (slug: string, status: CountryShortlistStatus) => {
    const next = updateCountryShortlistStatus(savedEntries, slug, status);
    writeEntries(next);
    setSavedEntries(next);

    const result = await syncCountryShortlist(next, "replace");
    if (result.authenticated && result.synced) {
      writeEntries(result.entries);
      setSavedEntries(result.entries);
    }
  };

  const savedDestinations = savedEntries
    .map((entry) => {
      const destination = destinations.find((item) => item.slug === entry.slug);

      if (!destination) {
        return null;
      }

      return { destination, entry };
    })
    .filter(
      (
        item,
      ): item is {
        destination: DestinationProfile;
        entry: (typeof savedEntries)[number];
      } => Boolean(item),
    );

  if (!savedDestinations.length) {
    return (
      <section className="reading-panel rounded-[1.9rem] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="section-label">Saved country shortlist</span>
            <h2 className="display-copy mt-4 text-3xl font-semibold">
              {locale === "bn"
                ? "যে দেশগুলো এখনও বাসায় ব্যাখ্যা করা যায়, সেগুলো রেখে দিন"
                : "Keep the countries you still want to defend at home"}
            </h2>
          </div>
          <span className="chip">{copy.shortlist.savedCountriesEmpty}</span>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--muted)]">
          Save countries when the scholarship logic, cost pressure, and long-term
          story still feel believable. Once two or more survive, you can reopen
          the compare page without rebuilding the country set again.
        </p>
      </section>
    );
  }

  return (
    <section className="reading-panel rounded-[1.9rem] p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="section-label">Saved country shortlist</span>
          <h2 className="display-copy mt-4 text-3xl font-semibold">
            The countries that still feel honest after the first cut
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <span className="chip">{savedDestinations.length} countries saved</span>
          {savedDestinations.length >= 2 ? (
            <Link
              href={{
                pathname: "/compare/countries",
                query: {
                  ...(budget > 0 ? { budget } : {}),
                  level,
                  priority,
                  slugs: savedDestinations
                    .map(({ destination }) => destination.slug)
                    .join(","),
                  ...(subject ? { subject } : {}),
                  track,
                },
              }}
              className="cta-primary cta-sm"
            >
              {locale === "bn" ? "সেভ করা দেশগুলো তুলনা করুন" : "Compare saved countries"}
            </Link>
          ) : null}
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {savedDestinations.map(({ destination, entry }) => {
          const insight = getCountryTrackInsight(
            destination,
            track,
            priority,
            level,
            subject,
          );
          const family = getFamilySummary(destination, track);
          const selectedStatus =
            countryShortlistStatusOptions.find((option) => option.value === entry.status) ??
            countryShortlistStatusOptions[0];

          return (
            <article
              key={destination.slug}
              className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="display-copy text-2xl font-semibold">
                    {destination.name}
                  </h3>
                  <p className="text-sm text-[var(--muted)]">{destination.region}</p>
                </div>
                <span className="chip">{insight.fitBand}</span>
              </div>

              <p className="mt-4 text-sm leading-7">{insight.summary}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Add current programme and city costs in the verified-input planner
                before treating this saved country as affordable.
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {insight.scholarshipLens}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {family.headline}
              </p>
              <div className="mt-4 rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                  Why this is still saved
                </p>
                <label className="mt-3 block">
                  <span className="sr-only">Saved country status</span>
                  <select
                    value={entry.status}
                    onChange={(event) =>
                      updateStatus(
                        destination.slug,
                        event.target.value as CountryShortlistStatus,
                      )
                    }
                    className="soft-field"
                  >
                    {countryShortlistStatusOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
                <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                  {selectedStatus.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={{
                    pathname: `/destinations/${destination.slug}`,
                    query: {
                      ...(budget > 0 ? { budget } : {}),
                      level,
                      priority,
                      ...(subject ? { subject } : {}),
                      track,
                    },
                  }}
                  className="cta-primary cta-sm"
                >
                  {locale === "bn" ? "দেশের গবেষণা পাতা খুলুন" : "Open country research page"}
                </Link>
                <CountryShortlistButton slug={destination.slug} compact locale={locale} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
