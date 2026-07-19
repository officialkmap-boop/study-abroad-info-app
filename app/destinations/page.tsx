import { DestinationBrowser } from "@/components/destination-browser";
import {
  getStudyTrack,
  normalizeLevel,
  normalizePriority,
  normalizeTrack,
} from "@/lib/decision-data";
import { getRequestLocale } from "@/lib/locale.server";
import { getMainCopy } from "@/lib/main-copy";
import { MotionReveal } from "@/components/motion-reveal";
import { getLaunchDestinationProfiles } from "@/lib/site-data";

export const metadata = {
  title: "Destinations",
  description:
    "Compare countries by subject fit, BDT cost, scholarships, work reality, and grounded next-step planning for Bangladeshi students.",
};

type DestinationsPageProps = {
  searchParams?: Promise<{
    budget?: string;
    level?: string;
    priority?: string;
    subject?: string;
    track?: string;
  }>;
};

export default async function DestinationsPage({
  searchParams,
}: DestinationsPageProps) {
  const locale = await getRequestLocale();
  const copy = getMainCopy(locale);
  const resolvedSearchParams = await searchParams;
  const budget = Number(resolvedSearchParams?.budget ?? "0");
  const normalizedTrack = normalizeTrack(resolvedSearchParams?.track);
  const initialSubject = getStudyTrack(normalizedTrack).subjectExamples.includes(
    resolvedSearchParams?.subject ?? "",
  )
    ? resolvedSearchParams?.subject
    : undefined;

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="mb-8 max-w-3xl" data-motion-item data-motion-accent>
          <span className="section-label">{copy.destinations.eyebrow}</span>
          <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            {copy.destinations.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            {copy.destinations.intro}
          </p>
        </div>

        <div data-motion-item>
          <DestinationBrowser
            destinations={getLaunchDestinationProfiles()}
            initialBudget={Number.isNaN(budget) ? 0 : budget}
            initialLevel={normalizeLevel(resolvedSearchParams?.level)}
            initialPriority={normalizePriority(resolvedSearchParams?.priority)}
            initialSubject={initialSubject}
            initialTrack={normalizedTrack}
          />
        </div>
      </section>
    </MotionReveal>
  );
}
