import {
  getProgrammeResearchFacts,
  type UniversityProgrammeResearch,
} from "@/lib/university-programme-research";

type UniversityProgrammeEvidenceProps = {
  research: UniversityProgrammeResearch;
};

export function UniversityProgrammeEvidence({ research }: UniversityProgrammeEvidenceProps) {
  const facts = getProgrammeResearchFacts(research);

  return (
    <section className="mt-10 rounded-[2.2rem] border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8" data-motion-item>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="section-label">P1 programme evidence</span>
          <h2 className="display-copy mt-4 text-3xl font-semibold">{research.programmeName}</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">{research.institutionType} · official university sources</p>
        </div>
        <span className="chip">Field-level checks</span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {facts.map(([label, fact]) => (
          <article key={label} className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">{label}</h3>
              <span className="chip">{fact.status === "published" ? "Officially checked" : "Exact value unknown"}</span>
            </div>
            <p className="mt-3 text-sm leading-7">{fact.display}</p>
            {fact.notes ? (
              <p className="mt-2 text-xs leading-6 text-[var(--muted)]">{fact.notes}</p>
            ) : null}
            <a href={fact.sourceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm font-semibold text-[var(--brand)]">
              {fact.sourceTitle} ↗
            </a>
            <p className="mt-2 text-xs leading-6 text-[var(--muted)]">
              Checked {fact.checkedAt}
              {fact.effectiveAt ? ` · applies to ${fact.effectiveAt}` : ""}
              {` · review by ${fact.reviewBy}`}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-5 rounded-[1.4rem] border border-dashed border-[var(--line)] bg-white/70 p-4">
        <p className="text-sm font-semibold">Programme strengths to verify against your transcript</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {research.specialisations.map((item) => <span key={item} className="chip">{item}</span>)}
        </div>
      </div>
    </section>
  );
}
