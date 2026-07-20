"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { UniversityShortlistButton } from "@/components/university-shortlist-button";
import { type Locale } from "@/lib/locale";
import { getMainCopy } from "@/lib/main-copy";
import {
  parseUniversityShortlistEntries,
  getUniversitySnapshotFreshness,
  UNIVERSITY_SHORTLIST_EVENT,
  UNIVERSITY_SHORTLIST_KEY,
  universityShortlistStatusOptions,
  type UniversityShortlistStatus,
  updateUniversityShortlistStatus,
} from "@/lib/university-shortlist";
import { syncUniversityShortlist } from "@/lib/shortlist-sync";
import type { UniversityProfile } from "@/lib/university-data";

type SavedUniversityShortlistProps = {
  locale?: Locale;
  universities: UniversityProfile[];
  track: string;
};

function readSavedEntries() {
  return parseUniversityShortlistEntries(
    window.localStorage.getItem(UNIVERSITY_SHORTLIST_KEY),
  );
}

function writeEntries(entries: ReturnType<typeof readSavedEntries>) {
  window.localStorage.setItem(UNIVERSITY_SHORTLIST_KEY, JSON.stringify(entries));
  window.dispatchEvent(new Event(UNIVERSITY_SHORTLIST_EVENT));
}

export function SavedUniversityShortlist({
  locale = "en",
  universities,
  track,
}: SavedUniversityShortlistProps) {
  const copy = getMainCopy(locale);
  const [savedEntries, setSavedEntries] = useState<ReturnType<typeof readSavedEntries>>([]);

  useEffect(() => {
    const sync = () => {
      setSavedEntries(readSavedEntries());
    };

    sync();
    void (async () => {
      const result = await syncUniversityShortlist(readSavedEntries());
      if (result.authenticated && result.synced) {
        writeEntries(result.entries);
        setSavedEntries(result.entries);
      }
    })();
    window.addEventListener(UNIVERSITY_SHORTLIST_EVENT, sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener(UNIVERSITY_SHORTLIST_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const updateStatus = async (slug: string, status: UniversityShortlistStatus) => {
    const next = updateUniversityShortlistStatus(savedEntries, slug, status);
    writeEntries(next);
    setSavedEntries(next);

    const result = await syncUniversityShortlist(next, "replace");
    if (result.authenticated && result.synced) {
      writeEntries(result.entries);
      setSavedEntries(result.entries);
    }
  };

  const savedUniversities = savedEntries
    .map((entry) => {
      const university = universities.find((item) => item.slug === entry.slug);

      if (!university) {
        return null;
      }

      return { university, entry };
    })
    .filter(
      (
        item,
      ): item is {
        university: UniversityProfile;
        entry: (typeof savedEntries)[number];
      } => Boolean(item),
    );

  if (!savedUniversities.length) {
    return (
      <section className="reading-panel rounded-[1.9rem] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="section-label">Saved university shortlist</span>
            <h2 className="display-copy mt-4 text-3xl font-semibold">
              {locale === "bn"
                ? "যে বিশ্ববিদ্যালয়গুলো পরিবারে নিয়ে যেতে চান, সেগুলো সেভ করুন"
                : "Save the options you want to bring into a family discussion"}
            </h2>
          </div>
          <span className="chip">{copy.shortlist.savedUniversitiesEmpty}</span>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--muted)]">
          When a university page feels worth revisiting, save it. Your shortlist
          will stay here, and once you have two or more options you can open the
          compare screen without rebuilding the whole list.
        </p>
      </section>
    );
  }

  return (
    <section className="reading-panel rounded-[1.9rem] p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="section-label">Saved university shortlist</span>
          <h2 className="display-copy mt-4 text-3xl font-semibold">
            The universities you kept alive after the first cut
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <span className="chip">{savedUniversities.length} universities saved</span>
          {savedUniversities.length >= 2 ? (
            <Link
              href={{
                pathname: "/compare/universities",
                query: {
                  track,
                  slugs: savedUniversities
                    .map(({ university }) => university.slug)
                    .join(","),
                },
              }}
              className="cta-primary cta-sm"
            >
              {locale === "bn"
                ? "সেভ করা বিশ্ববিদ্যালয়গুলো তুলনা করুন"
                : "Compare saved universities"}
            </Link>
          ) : null}
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {savedUniversities.map(({ university, entry }) => {
          const selectedStatus =
            universityShortlistStatusOptions.find((option) => option.value === entry.status) ??
            universityShortlistStatusOptions[0];
          const snapshotFreshness = getUniversitySnapshotFreshness(
            entry.evidenceSnapshot,
          );

          return (
          <article
            key={university.slug}
            className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="display-copy text-2xl font-semibold">
                  {university.name}
                </h3>
                <p className="text-sm text-[var(--muted)]">
                  {university.destinationName} - {university.city}
                </p>
              </div>
              <span className="chip">{university.band}</span>
            </div>
            <p className="mt-4 text-sm leading-7">{university.bestFor}</p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {university.totalCostLabel}
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {university.outcomeLens}
            </p>
            <div className="mt-4 rounded-[1.2rem] border border-[var(--line)] bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                  Saved evidence snapshot
                </p>
                <span className="chip">
                  {snapshotFreshness === "current"
                    ? "Current on this device"
                    : snapshotFreshness === "stale"
                      ? "Recheck required"
                      : "No evidence snapshot"}
                </span>
              </div>
              {entry.evidenceSnapshot ? (
                <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                  {entry.evidenceSnapshot.programmeName} was checked {entry.evidenceSnapshot.checkedAt}
                  {` and saved ${entry.evidenceSnapshot.savedAt.slice(0, 10)}. Review by ${entry.evidenceSnapshot.reviewBy}.`}
                </p>
              ) : (
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  This item was saved before field-level programme evidence was attached.
                  Reopen the university page before treating it as application-ready.
                </p>
              )}
            </div>
            <div className="mt-4 rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                Why this is still saved
              </p>
              <label className="mt-3 block">
                <span className="sr-only">Saved university status</span>
                <select
                  value={entry.status}
                  onChange={(event) =>
                    updateStatus(
                      university.slug,
                      event.target.value as UniversityShortlistStatus,
                    )
                  }
                  className="soft-field"
                >
                  {universityShortlistStatusOptions.map((option) => (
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
                  pathname: `/universities/${university.slug}`,
                  query: { track },
                }}
                className="cta-primary cta-sm"
              >
                {locale === "bn" ? "বিশ্ববিদ্যালয়ের পেজ খুলুন" : "Open university page"}
              </Link>
              <UniversityShortlistButton
                slug={university.slug}
                compact
                evidenceSnapshot={university.programmeEvidenceSnapshot}
                locale={locale}
              />
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
}
