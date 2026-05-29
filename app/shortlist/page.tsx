import { MotionReveal } from "@/components/motion-reveal";
import { ShortlistWorkspace } from "@/components/shortlist-workspace";
import {
  normalizeLevel,
  normalizePriority,
  normalizeTrack,
} from "@/lib/decision-data";
import { getRequestLocale } from "@/lib/locale.server";
import { destinationProfiles } from "@/lib/site-data";

export const metadata = {
  title: "Shortlist",
  description:
    "A decision-first shortlist workspace that helps Bangladeshi students compare countries, universities, cost pressure, and next-step reality.",
};

type ShortlistPageProps = {
  searchParams?: Promise<{
    budget?: string;
    level?: string;
    priority?: string;
    subject?: string;
    track?: string;
  }>;
};

export default async function ShortlistPage({
  searchParams,
}: ShortlistPageProps) {
  const resolvedSearchParams = await searchParams;
  const budget = Number(resolvedSearchParams?.budget ?? "2500000");
  const locale = await getRequestLocale();

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <ShortlistWorkspace
          destinations={destinationProfiles}
          initialBudget={Number.isNaN(budget) ? 2500000 : budget}
          initialLevel={normalizeLevel(resolvedSearchParams?.level)}
          initialPriority={normalizePriority(resolvedSearchParams?.priority)}
          initialSubject={resolvedSearchParams?.subject}
          initialTrack={normalizeTrack(resolvedSearchParams?.track)}
          locale={locale}
        />
      </section>
    </MotionReveal>
  );
}
