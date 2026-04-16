import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MotionReveal } from "@/components/motion-reveal";
import { SubjectTrackGrid } from "@/components/subject-track-grid";
import {
  buildUniversityDecisionCards,
  getRankedDestinationMatches,
  studyTracks,
  type StudyTrackSlug,
} from "@/lib/decision-data";
import { destinationProfiles } from "@/lib/site-data";

const trackNotes: Record<
  StudyTrackSlug,
  {
    intro: string;
    rankingAdvice: string;
    watchOut: string;
    familyQuestion: string;
  }
> = {
  business: {
    intro:
      "Business and management students usually need a balance of affordability, internship exposure, and brand value rather than chasing only one headline ranking.",
    rankingAdvice:
      "For business, overall university reputation matters, but subject strength, city network, and cost discipline often matter more for Bangladeshi families.",
    watchOut:
      "A mid-ranked university in a financially manageable city can be a better decision than an expensive badge with weak return on investment.",
    familyQuestion:
      "Will this business degree leave enough room for internships, networking, and a realistic job path after graduation?",
  },
  mba: {
    intro:
      "MBA should be treated as its own journey. Students usually care more about ROI, employability, and network strength than generic university prestige.",
    rankingAdvice:
      "For MBA, subject ranking and employer signal matter much more than general university branding alone.",
    watchOut:
      "If the work-experience story, budget, or post-study job plan is weak, a flashy MBA can become an expensive mistake.",
    familyQuestion:
      "Is this MBA likely to improve salary and employability enough to justify the full cost?",
  },
  "computer-science": {
    intro:
      "CSE and IT students usually need a strong mix of subject quality, technical ecosystem, and post-study work opportunity.",
    rankingAdvice:
      "For tech fields, subject strength, industry links, and city-level opportunity usually matter more than broad brand aura.",
    watchOut:
      "A well-known university does not automatically solve visa, budget, or internship access if the city is too expensive or the plan is too vague.",
    familyQuestion:
      "Will this path build practical skills, internships, and a real work route after graduation?",
  },
  engineering: {
    intro:
      "Engineering decisions should be judged through technical fit, lab quality, work exposure, and the long-term employability of the specific discipline.",
    rankingAdvice:
      "For engineering, subject reputation usually matters more than a university's overall fame, especially in mechanical, civil, and EEE-heavy paths.",
    watchOut:
      "Students often underestimate language barriers, city cost, and how much local industry exposure matters in technical hiring.",
    familyQuestion:
      "Does this engineering path lead to a labour market where international graduates can realistically find work?",
  },
  "science-health": {
    intro:
      "Science, biotech, and public-health choices need careful screening because costs, licensing, and post-study pathways vary sharply.",
    rankingAdvice:
      "For this track, subject relevance, lab or public-health ecosystem, and licensing reality matter much more than a raw global rank number.",
    watchOut:
      "Some health-related degrees look strong on paper but become hard to use without local licensing, extra exams, or expensive follow-up study.",
    familyQuestion:
      "After the degree, can this student realistically work in the field or will extra licensing block the path?",
  },
  "social-sciences": {
    intro:
      "Social-science students need to balance intellectual fit with outcome realism, because the long-term return differs greatly by country and city.",
    rankingAdvice:
      "Here, subject ranking should be treated as useful context, not as the only truth. Cost, language, and work route matter heavily.",
    watchOut:
      "A strong academic experience can still be a poor migration or work decision if the employment market is narrow for international graduates.",
    familyQuestion:
      "Is this social-science degree worth the cost when we look at work reality, not just academic quality?",
  },
  humanities: {
    intro:
      "Humanities and arts students need especially honest filtering because cultural fit, language, and post-study outcomes can vary a lot.",
    rankingAdvice:
      "For humanities, rankings help, but the safer decision usually comes from cost discipline, language reality, and a clear plan for what comes after the degree.",
    watchOut:
      "This is the track where a beautiful university page can hide a very hard employability story if the student does not plan carefully.",
    familyQuestion:
      "What is the realistic payoff of this humanities path after tuition, living cost, and work limits are counted together?",
  },
};

type PageProps = {
  params: Promise<{ track: string }>;
};

export async function generateStaticParams() {
  return studyTracks.map((track) => ({ track: track.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { track } = await params;
  const selectedTrack = studyTracks.find((item) => item.slug === track);

  if (!selectedTrack) {
    return { title: "Study track not found" };
  }

  return {
    title: `${selectedTrack.label}`,
    description: `Compare destinations and university picks for ${selectedTrack.label.toLowerCase()} with cost, outcome, and family-fit context.`,
  };
}

export default async function SubjectTrackPage({ params }: PageProps) {
  const { track } = await params;
  const selectedTrack = studyTracks.find(
    (item) => item.slug === track,
  );

  if (!selectedTrack) {
    notFound();
  }

  const notes = trackNotes[selectedTrack.slug];
  const rankedDestinations = getRankedDestinationMatches(
    destinationProfiles,
    selectedTrack.slug,
    "career",
  ).slice(0, 4);

  const universitySpotlight = rankedDestinations.flatMap(({ destination }) =>
    buildUniversityDecisionCards(destination, selectedTrack.slug)
      .slice(0, 1)
      .map((card) => ({
        ...card,
        country: destination.name,
        destinationSlug: destination.slug,
      })),
  );

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="reading-panel rounded-[2.2rem] p-7 md:p-10" data-motion-item data-motion-accent>
            <div className="flex flex-wrap items-center gap-3">
              <span className="section-label">Subject page</span>
              <span className="chip">{selectedTrack.shortLabel}</span>
            </div>
            <h1 className="display-copy mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
              {selectedTrack.label}
            </h1>
            <p className="hero-subcopy mt-5">{notes.intro}</p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <section className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Ranking lens
                </h2>
                <p className="mt-3 text-sm leading-7">{notes.rankingAdvice}</p>
              </section>
              <section className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Watch-out
                </h2>
                <p className="mt-3 text-sm leading-7">{notes.watchOut}</p>
              </section>
              <section className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Family question
                </h2>
                <p className="mt-3 text-sm leading-7">{notes.familyQuestion}</p>
              </section>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={{
                  pathname: "/shortlist",
                  query: { track: selectedTrack.slug, priority: "career" },
                }}
                className="cta-primary"
              >
                Build a shortlist for this track
              </Link>
              <Link
                href={{
                  pathname: "/destinations",
                  query: { track: selectedTrack.slug, priority: "career" },
                }}
                className="cta-secondary"
              >
                See countries for this track
              </Link>
            </div>
          </article>

          <section className="reading-panel rounded-[2.2rem] p-7" data-motion-item>
            <span className="section-label">Common subjects</span>
            <h2 className="display-copy mt-4 text-3xl font-semibold">
              Students usually arrive through these search terms
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {selectedTrack.subjectExamples.map((subject) => (
                <span key={subject} className="chip">
                  {subject}
                </span>
              ))}
            </div>
            <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
              This track page is the simplified consumer layer. Underneath it,
              the app can still treat BBA and MBA differently, or weigh
              engineering very differently from humanities, without making the
              first experience feel heavy.
            </p>
          </section>
        </div>

        <section className="mt-12" data-motion-item>
          <div className="mb-6 max-w-3xl">
            <span className="section-label">Countries to inspect first</span>
            <h2 className="display-copy mt-4 text-4xl font-semibold tracking-tight">
              The best starting countries for {selectedTrack.shortLabel.toLowerCase()} are not always the most famous ones.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {rankedDestinations.map(({ destination, insight, fitsBudget }) => (
              <Link
                key={destination.slug}
                href={{
                  pathname: `/destinations/${destination.slug}`,
                  query: { track: selectedTrack.slug, priority: "career" },
                }}
                className="reading-panel panel-link rounded-[1.9rem] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="chip">{insight.fitBand}</span>
                  <span className="text-sm font-semibold text-[var(--muted)]">
                    {fitsBudget ? "Budget-feasible path" : "Needs a stronger budget story"}
                  </span>
                </div>
                <h3 className="display-copy mt-4 text-2xl font-semibold">
                  {destination.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {insight.summary}
                </p>
                <p className="mt-3 text-sm leading-7">
                  Best lanes: {insight.topSubjects.join(", ")}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12" data-motion-item>
          <div className="mb-6 max-w-3xl">
            <span className="section-label">University spotlight</span>
            <h2 className="display-copy mt-4 text-4xl font-semibold tracking-tight">
              One first-look university from each strong country
            </h2>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {universitySpotlight.map((university) => (
              <article
                key={`${university.country}-${university.name}`}
                className="reading-panel rounded-[1.8rem] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{university.name}</p>
                    <p className="text-sm text-[var(--muted)]">
                      {university.country} - {university.city}
                    </p>
                  </div>
                  <span className="chip">{university.band}</span>
                </div>
                <p className="mt-4 text-sm leading-7">
                  Strongest for: {university.strongestSubjects.join(", ")}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {university.costLens}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {university.partTimeReality}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={{
                      pathname: `/universities/${university.destinationSlug}-${university.name
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-+|-+$/g, "")}`,
                      query: { track: selectedTrack.slug },
                    }}
                    className="cta-primary cta-sm"
                  >
                    Open university page
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12" data-motion-item>
          <div className="mb-6">
            <span className="section-label">Other tracks</span>
            <h2 className="display-copy mt-4 text-3xl font-semibold">
              If this is not the right lane, switch here
            </h2>
          </div>
          <SubjectTrackGrid selectedTrack={selectedTrack.slug} compact />
        </section>
      </section>
    </MotionReveal>
  );
}
