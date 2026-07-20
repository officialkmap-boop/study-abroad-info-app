import {
  getProgrammeResearchFacts,
  type UniversityProgrammeResearch,
} from "@/lib/university-programme-research";

type UniversityProgrammeComparisonProps = {
  research: UniversityProgrammeResearch;
};

export function UniversityProgrammeComparison({
  research,
}: UniversityProgrammeComparisonProps) {
  return (
    <section className="rounded-[1.4rem] border border-[var(--line)] bg-white/80 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
            Official programme evidence
          </p>
          <h3 className="mt-2 text-base font-semibold">{research.programmeName}</h3>
        </div>
        <span className="chip">Checked {research.programmeStructure.checkedAt}</span>
      </div>

      <dl className="mt-4 space-y-4">
        {getProgrammeResearchFacts(research).map(([label, fact]) => (
          <div key={label} className="border-t border-[var(--line)] pt-3 first:border-t-0 first:pt-0">
            <dt className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              <span>{label}</span>
              <span>{fact.status === "published" ? "Officially checked" : "Exact value unknown"}</span>
            </dt>
            <dd className="mt-2 text-sm leading-7">{fact.display}</dd>
            <a
              href={fact.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex text-xs font-semibold text-[var(--brand)]"
            >
              {fact.sourceTitle} ↗
            </a>
            <p className="mt-1 text-xs leading-6 text-[var(--muted)]">
              Review by {fact.reviewBy}
            </p>
          </div>
        ))}
      </dl>
    </section>
  );
}
