import { MotionReveal } from "@/components/motion-reveal";
import { ShortlistWorkspace } from "@/components/shortlist-workspace";
import {
  normalizeLevel,
  normalizePriority,
  normalizeTrack,
} from "@/lib/decision-data";
import { getRequestLocale } from "@/lib/locale.server";
import { getValidSelectedDestinationSlugs } from "@/lib/reality-check-links";
import { normalizeShortlistBudget } from "@/lib/shortlist-links";
import { getLaunchDestinationProfiles } from "@/lib/site-data";

export const metadata = {
  title: "Shortlist",
  description:
    "A decision-first shortlist workspace that helps Bangladeshi students compare countries, universities, cost pressure, and next-step reality.",
};

type ShortlistPageProps = {
  searchParams?: Promise<{
    budget?: string | string[];
    level?: string;
    priority?: string;
    slugs?: string | string[];
    subject?: string;
    track?: string;
  }>;
};

export default async function ShortlistPage({
  searchParams,
}: ShortlistPageProps) {
  const resolvedSearchParams = await searchParams;
  const budget = normalizeShortlistBudget(resolvedSearchParams?.budget);
  const locale = await getRequestLocale();
  const destinations = getLaunchDestinationProfiles();
  const initialSelectedSlugs = getValidSelectedDestinationSlugs(
    resolvedSearchParams?.slugs,
    destinations.map((destination) => destination.slug),
  );

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <ShortlistWorkspace
          destinations={destinations}
          initialBudget={budget}
          initialLevel={normalizeLevel(resolvedSearchParams?.level)}
          initialPriority={normalizePriority(resolvedSearchParams?.priority)}
          initialSelectedSlugs={initialSelectedSlugs}
          initialSubject={resolvedSearchParams?.subject}
          initialTrack={normalizeTrack(resolvedSearchParams?.track)}
          locale={locale}
        />
      </section>
    </MotionReveal>
  );
}
