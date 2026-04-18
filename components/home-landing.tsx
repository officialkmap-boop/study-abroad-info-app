"use client";

import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { StudyPathFinder } from "@/components/study-path-finder";
import { getTopTracks } from "@/lib/decision-data";
import type {
  CommunityPost,
  ConsultancyProfile,
  DestinationProfile,
  ScholarshipListing,
} from "@/lib/site-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type HomeLandingProps = {
  destinations: DestinationProfile[];
  scholarships: ScholarshipListing[];
  communityPosts: CommunityPost[];
  consultancyProfiles: ConsultancyProfile[];
};

export function HomeLanding({
  destinations,
  scholarships,
  communityPosts,
  consultancyProfiles,
}: HomeLandingProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const universityCount = destinations.reduce(
    (total, destination) => total + destination.universities.length,
    0,
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({
          defaults: { duration: 0.85, ease: "power3.out" },
        });

        gsap.to("[data-ambient-orb='left']", {
          x: 18,
          y: 14,
          duration: 8.2,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });

        gsap.to("[data-ambient-orb='right']", {
          x: -16,
          y: -12,
          duration: 9.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });

        intro
          .from("[data-hero-badge]", { y: 24, autoAlpha: 0 })
          .from(
            "[data-hero-word]",
            { yPercent: 110, autoAlpha: 0, stagger: 0.06 },
            "-=0.4",
          )
          .from("[data-hero-copy]", { y: 22, autoAlpha: 0 }, "-=0.45")
          .from(
            "[data-hero-stat]",
            { y: 28, autoAlpha: 0, stagger: 0.08 },
            "-=0.45",
          );

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.from(element, {
            y: 44,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 84%",
              once: true,
            },
          });
        });
      });
    },
    { scope: containerRef },
  );

  return (
    <section ref={containerRef} className="relative overflow-hidden">
      <div
        data-ambient-orb="left"
        className="signal-orb left-[-6rem] top-[6rem] bg-[rgba(23,89,74,0.34)]"
      />
      <div
        data-ambient-orb="right"
        className="signal-orb right-[-4rem] top-[14rem] bg-[rgba(200,138,40,0.18)]"
      />
      <div className="grid-fade" />

      <div className="page-shell py-12 md:py-16">
        <section className="reading-panel relative overflow-hidden rounded-[2.5rem] px-6 py-8 md:px-10 md:py-12">
          <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
            <div>
              <div data-hero-badge className="section-label">
                Built for Bangladeshi students and the families funding the decision
              </div>
              <h1 className="display-copy mt-6 text-balance text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
                <span data-hero-word className="inline-block">
                  Start
                </span>{" "}
                <span data-hero-word className="inline-block">
                  with
                </span>
                <br />
                <span data-hero-word className="inline-block">
                  your subject,
                </span>{" "}
                <span data-hero-word className="inline-block">
                  your budget,
                </span>{" "}
                <span data-hero-word className="inline-block text-[var(--brand)]">
                  and what happens after graduation.
                </span>
              </h1>
              <p data-hero-copy className="hero-subcopy mt-6">
                Nexa Abroad helps you choose a study path without guessing from
                rankings alone. Pick a subject lane, compare countries honestly,
                inspect the universities that actually fit, and pressure-test the
                full money story before you invest more time or hope.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  [`${destinations.length}`, "country scorecards live"],
                  [`${universityCount}`, "universities in the decision set"],
                  [`${scholarships.length}`, "scholarship routes seeded"],
                  [`${communityPosts.length}`, "student evidence threads to pressure-test decisions"],
                ].map(([value, label]) => (
                  <article
                    key={label}
                    data-hero-stat
                    className="glass-panel rounded-[1.75rem] p-5"
                  >
                    <p className="display-copy text-4xl font-semibold">{value}</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      {label}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div data-hero-stat>
              <StudyPathFinder destinations={destinations} />
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Start from your real path",
              text: "Students do not think in generic country names. They think in terms like BBA, MBA, CSE, EEE, Public Health, budget pressure, and whether the degree changes life after graduation.",
            },
            {
              title: "Keep cost in BDT first",
              text: "Family budget pressure should stay visible from the first click. It is better to kill a weak option early than waste months on a path that never fit the money story.",
            },
            {
              title: "Use sources without drowning in them",
              text: "Official rules, student evidence, and consultancy checks should support the decision in separate lanes. That keeps the product useful instead of noisy.",
            },
          ].map((item) => (
            <article
              key={item.title}
              data-reveal
              className="reading-panel rounded-[2rem] p-6"
            >
              <h2 className="display-copy text-2xl font-semibold">{item.title}</h2>
              <p className="mt-3 leading-7 text-[var(--muted)]">{item.text}</p>
            </article>
          ))}
        </section>

        <section className="mt-16 grid gap-5 lg:grid-cols-[0.6fr_0.4fr]">
          <article className="reading-panel rounded-[2rem] p-6 md:p-8" data-reveal>
            <span className="section-label">How to use it</span>
            <h2 className="display-copy mt-4 text-4xl font-semibold tracking-tight">
              One clear path, not a dozen disconnected tabs
            </h2>
            <div className="mt-6 space-y-4">
              {[
                "Pick your study level, subject lane, and budget before you read anything long.",
                "Get a shortlist of countries with a reason for each one, not a wall of random options.",
                "Open only the countries that still make sense after cost, scholarship, work, and outcome checks.",
                "Compare prestige, balanced, and value university picks before you spend more time or money.",
              ].map((item) => (
                <div key={item} className="editorial-note">
                  {item}
                </div>
              ))}
            </div>
          </article>

          <article className="reading-panel rounded-[2rem] p-6 md:p-8" data-reveal>
            <span className="section-label">What this should save you from</span>
            <h2 className="display-copy mt-4 text-3xl font-semibold">
              You should not need to restart the whole search after every click
            </h2>
            <p className="mt-4 leading-7 text-[var(--muted)]">
              The point is not endless browsing. The point is a smaller, stronger
              set of decisions: which country fits, which universities deserve the
              attention, and where the family should be careful before committing.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/shortlist" className="cta-primary cta-sm">
                Build my shortlist
              </Link>
              <Link href="/sources-and-method" className="cta-secondary cta-sm">
                See sources and method
              </Link>
            </div>
          </article>
        </section>

        <section className="mt-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="section-label">Country scorecards</span>
              <h2 className="display-copy mt-4 text-4xl font-semibold tracking-tight">
                Country pages that answer the questions families actually ask
              </h2>
            </div>
            <Link href="/destinations" className="cta-secondary cta-sm">
              See the full destination shortlist
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {destinations.slice(0, 6).map((destination) => (
              <Link
                key={destination.slug}
                href={{
                  pathname: `/destinations/${destination.slug}`,
                  query: { track: getTopTracks(destination.slug)[0]?.slug },
                }}
                data-reveal
                className="reading-panel panel-link rounded-[2rem] p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="chip">{destination.region}</span>
                  <span className="text-sm font-semibold text-[var(--muted)]">
                    Verified {destination.lastVerifiedAt}
                  </span>
                </div>
                <h3 className="display-copy mt-4 text-3xl font-semibold">
                  {destination.name}
                </h3>
                <p className="mt-3 text-base leading-7 text-[var(--muted)]">
                  {destination.overview}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {getTopTracks(destination.slug).map((track) => (
                    <span key={track.slug} className="chip">
                      {track.shortLabel}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                  Subject fit, budget pressure, legal work reality, and what the
                  student can reasonably do after graduation sit on one page.
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-5 lg:grid-cols-[0.58fr_0.42fr]">
          <article data-reveal className="reading-panel rounded-[2rem] p-6 md:p-8">
            <span className="section-label">Scholarships</span>
            <h2 className="display-copy mt-4 text-3xl font-semibold">
              Scholarships matter when they change the decision, not when they only look good on a brochure.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              We surface the routes that are actually worth checking first, so
              students do not waste time on every shiny scholarship headline.
            </p>
            <div className="mt-6 grid gap-4">
              {scholarships.slice(0, 5).map((scholarship) => (
                <div
                  key={scholarship.slug}
                  className="rounded-[1.4rem] border border-[var(--line)] bg-white px-4 py-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold">{scholarship.name}</p>
                    <span className="chip">{scholarship.destinationName}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                    {scholarship.fitSignal}
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article data-reveal className="reading-panel rounded-[2rem] p-6 md:p-8">
            <span className="section-label">Student evidence</span>
            <h2 className="display-copy mt-4 text-3xl font-semibold">
              What students say once the brochure story ends
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              These are the field notes that help with housing, budgeting, and
              expectation-setting, not random panic threads.
            </p>
            <div className="mt-6 space-y-4">
              {communityPosts.slice(0, 3).map((post) => (
                <Link
                  key={post.id}
                  href={`/community/${post.slug}`}
                  className="block rounded-[1.4rem] border border-[var(--line)] bg-white px-4 py-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold">{post.title}</p>
                    <span className="chip">{post.type}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                    {post.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </article>
        </section>

        <section className="mt-16 grid gap-5 lg:grid-cols-[0.46fr_0.54fr]">
          <article data-reveal className="reading-panel rounded-[2rem] p-6 md:p-8">
            <span className="section-label">Consultancy checks</span>
            <h2 className="display-copy mt-4 text-3xl font-semibold">
              Check the public profile before you trust the sales call
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              The goal is not to shame consultancies. It is to give students one
              place to judge whether the service looks informed, transparent, and
              worth the fee.
            </p>
            <div className="mt-6 space-y-4">
              {consultancyProfiles.slice(0, 3).map((consultancy) => (
                <Link
                  key={consultancy.slug}
                  href={`/consultancies/${consultancy.slug}`}
                  className="block rounded-[1.4rem] border border-[var(--line)] bg-white px-4 py-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold">{consultancy.name}</p>
                    <span className="chip">{consultancy.verificationStatus}</span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    {consultancy.city} - {consultancy.countriesServed.join(", ")}
                  </p>
                </Link>
              ))}
            </div>
          </article>

          <article data-reveal className="reading-panel rounded-[2rem] p-6 md:p-8">
            <span className="section-label">Advisor</span>
            <h2 className="display-copy mt-4 text-3xl font-semibold">
              Ask a calmer question once you already have a shortlist
            </h2>
            <p className="mt-4 leading-7 text-[var(--muted)]">
              Use the advisor when you want help reducing the noise. It should
              help you compare options, spot the weak path early, and decide
              what to check next. It is support for the research workflow, not a
              replacement for source reading.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="chip">Which countries fit my subject and budget?</span>
              <span className="chip">Compare Germany vs Sweden for engineering</span>
              <span className="chip">What should my family check next?</span>
            </div>
            <Link href="/advisor" className="cta-primary mt-8">
              Open advisor
            </Link>
          </article>
        </section>
      </div>
    </section>
  );
}
