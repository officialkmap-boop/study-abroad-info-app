import { MotionReveal } from "@/components/motion-reveal";
import { UniversityBrowser } from "@/components/university-browser";
import { getStudyTrack, normalizeTrack } from "@/lib/decision-data";
import { getUniversityTrackOfficialInsight } from "@/lib/university-track-official-insights";
import { getUniversityProfiles } from "@/lib/university-data";

export const metadata = {
  title: "Universities",
  description:
    "Explore university options across all supported countries with subject fit, cost, and family-first comparison.",
};

type UniversitiesPageProps = {
  searchParams?: Promise<{ track?: string }>;
};

export default async function UniversitiesPage({
  searchParams,
}: UniversitiesPageProps) {
  const resolvedSearchParams = await searchParams;
  const track = normalizeTrack(resolvedSearchParams?.track);
  const selectedTrack = getStudyTrack(track);
  const universities = getUniversityProfiles(track);
  const trackBackedUniversities = universities.filter((university) =>
    Boolean(getUniversityTrackOfficialInsight(university.name, selectedTrack.slug)),
  );
  const trackBackedCountries = new Set(
    trackBackedUniversities.map((university) => university.destinationName),
  );

  return (
    <MotionReveal>
      <section className="page-shell py-14 md:py-18">
        <div className="max-w-4xl" data-motion-item data-motion-accent>
          <span className="section-label">Universities</span>
          <h1 className="display-copy mt-6 max-w-4xl text-4xl font-semibold leading-[1.06] md:text-[3.8rem]">
            Compare universities across countries without losing the subject lens.
          </h1>
          <p className="hero-subcopy mt-6">
            This page is built for the moment when the student already knows the
            subject lane and now needs to ask a harder question: which university
            options still look sensible after cost, work, and family pressure are
            placed on the table together?
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <span className="chip">{selectedTrack.label}</span>
            <span className="chip">Cross-country comparison</span>
            <span className="chip">
              {trackBackedUniversities.length} with official {selectedTrack.shortLabel.toLowerCase()} proof
            </span>
            <span className="chip">
              {trackBackedCountries.size} countries already backed
            </span>
          </div>
        </div>

        <div className="mt-12" data-motion-item>
          <UniversityBrowser universities={universities} track={track} />
        </div>
      </section>
    </MotionReveal>
  );
}
