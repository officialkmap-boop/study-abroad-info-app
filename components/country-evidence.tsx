import Link from "next/link";
import { BangladeshPreparation } from "@/components/bangladesh-preparation";
import {
  formatBdtCompact,
  getBudgetAssessment,
  getCountryResearch,
  getTuitionFact,
  type ResearchFact,
} from "@/lib/country-research";

type CountryEvidenceProps = {
  budget: number;
  level: string;
  slug: string;
};

function FactCard({ label, fact }: { label: string; fact: ResearchFact }) {
  return (
    <article className="rounded-[1.35rem] border border-[var(--line)] bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">{label}</p>
        <span className="chip">{fact.claimKind === "sourced-fact" ? "Sourced fact" : "Institution-specific unknown"}</span>
      </div>
      <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">{fact.display}</p>
      <a href={fact.sourceUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-[var(--brand)] underline">
        {fact.sourceTitle} <span aria-hidden="true">↗</span>
      </a>
      <p className="mt-2 text-xs leading-5 text-[var(--muted)]">Checked {fact.checkedAt} · review by {fact.reviewBy}</p>
    </article>
  );
}

export function CountryEvidence({ budget, level, slug }: CountryEvidenceProps) {
  const research = getCountryResearch(slug);
  if (!research) return null;
  const assessment = getBudgetAssessment(slug, level, budget);
  const tuition = getTuitionFact(research, level);

  return (
    <section className="mt-8 space-y-6" data-motion-item aria-labelledby="country-evidence-title">
      <article className="signal-panel rounded-[2rem] p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="section-label">Decision evidence</span>
            <h2 id="country-evidence-title" className="display-copy mt-4 text-3xl font-semibold">What changes the family decision</h2>
          </div>
          <span className="chip">Sources checked 20 July 2026</span>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="rounded-[1.4rem] border border-[var(--line)] bg-white p-5 lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Budget status</p>
            <p className="mt-2 text-2xl font-semibold">{assessment.label}</p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{assessment.explanation}</p>
            {assessment.planningFloorBdt ? (
              <p className="mt-4 rounded-[1rem] bg-[var(--brand-soft)] p-4 text-sm leading-7">
                <strong>{formatBdtCompact(assessment.planningFloorBdt)}</strong> is a derived planning floor from cited country inputs. It excludes programme-specific charges, travel/setup, insurance where unknown and family contingency.
              </p>
            ) : null}
          </div>
          <div className="rounded-[1.4rem] border border-[var(--line)] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">BDT conversion</p>
            <p className="mt-2 text-xl font-semibold">{research.bdtRate.display}</p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{research.bdtRate.notes}</p>
            <a href={research.bdtRate.sourceUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold underline">Bank rate sheet ↗</a>
          </div>
        </div>
      </article>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <FactCard label={`${level} tuition`} fact={tuition} />
        <FactCard label="Living-cost signal" fact={research.costs.living} />
        <FactCard label="Visa funds / liquidity" fact={research.costs.proofOfFunds} />
        <FactCard label="Visa charge" fact={research.costs.visaFee} />
        <FactCard label="Student work" fact={research.work} />
        <FactCard label="Post-study route" fact={research.postStudy} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <article className="reading-panel rounded-[2rem] p-6">
          <h2 className="display-copy text-2xl font-semibold">Bangladesh academic preparation</h2>
          <p className="mt-4 text-sm leading-7"><strong>Undergraduate:</strong> {research.education.undergraduate}</p>
          <p className="mt-3 text-sm leading-7"><strong>Postgraduate:</strong> {research.education.postgraduate}</p>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{research.education.bangladeshCaveat}</p>
        </article>
        <article className="reading-panel rounded-[2rem] p-6">
          <h2 className="display-copy text-2xl font-semibold">Parent funding checklist</h2>
          <ul className="mt-4 space-y-3 text-sm leading-7">
            {research.parentChecklist.map((item) => <li key={item}>• {item}</li>)}
          </ul>
        </article>
      </div>

      <BangladeshPreparation countrySlug={slug} />

      {research.scholarships.map((award) => (
        <article key={award.name} className="reading-panel rounded-[2rem] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="section-label">{award.type === "named-award" ? "Named scholarship" : "Official research route"}</span>
              <h2 className="display-copy mt-4 text-2xl font-semibold">{award.name}</h2>
            </div>
            <span className="chip">Checked {award.checkedAt}</span>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <p className="text-sm leading-7"><strong>Level:</strong> {award.studyLevel}</p>
            <p className="text-sm leading-7"><strong>Bangladesh eligibility:</strong> {award.bangladeshEligibility}</p>
            <p className="text-sm leading-7"><strong>Coverage:</strong> {award.coverage}</p>
            <p className="text-sm leading-7"><strong>Deadline:</strong> {award.deadline}</p>
            <p className="text-sm leading-7"><strong>Application:</strong> {award.applicationRoute}</p>
            <p className="text-sm leading-7"><strong>Realism:</strong> {award.realism}</p>
          </div>
          <a href={award.sourceUrl} target="_blank" rel="noreferrer" className="cta-secondary cta-sm mt-5">Open official scholarship source ↗</a>
        </article>
      ))}

      <article className="reading-panel rounded-[2rem] p-6">
        <h2 className="display-copy text-2xl font-semibold">Next actions</h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-2">
          {research.nextActions.map((item, index) => (
            <li key={item} className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4 text-sm leading-7"><strong>{index + 1}.</strong> {item}</li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={{ pathname: "/cost-planner", query: { destination: slug, ...(budget > 0 ? { budget } : {}) } }} className="cta-primary cta-sm">Build full cost exposure</Link>
          <Link href={{ pathname: "/scholarships", query: { destination: research.name } }} className="cta-secondary cta-sm">Compare scholarship records</Link>
        </div>
      </article>
    </section>
  );
}
