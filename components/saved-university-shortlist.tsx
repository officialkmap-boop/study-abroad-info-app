"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { UniversityShortlistButton } from "@/components/university-shortlist-button";
import {
  parseUniversityShortlist,
  UNIVERSITY_SHORTLIST_EVENT,
  UNIVERSITY_SHORTLIST_KEY,
} from "@/lib/university-shortlist";
import type { UniversityProfile } from "@/lib/university-data";

type SavedUniversityShortlistProps = {
  universities: UniversityProfile[];
  track: string;
};

function readSavedSlugs() {
  return parseUniversityShortlist(window.localStorage.getItem(UNIVERSITY_SHORTLIST_KEY));
}

export function SavedUniversityShortlist({
  universities,
  track,
}: SavedUniversityShortlistProps) {
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => {
      setSavedSlugs(readSavedSlugs());
    };

    sync();
    window.addEventListener(UNIVERSITY_SHORTLIST_EVENT, sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener(UNIVERSITY_SHORTLIST_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const savedUniversities = savedSlugs
    .map((slug) => universities.find((university) => university.slug === slug))
    .filter((university): university is UniversityProfile => Boolean(university));

  if (!savedUniversities.length) {
    return (
      <section className="reading-panel rounded-[1.9rem] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="section-label">Saved university shortlist</span>
            <h2 className="display-copy mt-4 text-3xl font-semibold">
              Save the options you want to bring into a family discussion
            </h2>
          </div>
          <span className="chip">No universities saved yet</span>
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
                query: { track, slugs: savedUniversities.map((item) => item.slug).join(",") },
              }}
              className="cta-primary cta-sm"
            >
              Compare saved universities
            </Link>
          ) : null}
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {savedUniversities.map((university) => (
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
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={{
                  pathname: `/universities/${university.slug}`,
                  query: { track },
                }}
                className="cta-primary cta-sm"
              >
                Open university page
              </Link>
              <UniversityShortlistButton slug={university.slug} compact />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
