import {
  getBangladeshFundingPreparation,
  getBangladeshPreparationItems,
  type PreparationStage,
} from "@/lib/bangladesh-preparation";

type BangladeshPreparationProps = {
  countrySlug: string;
};

const stages: PreparationStage[] = [
  "Before application",
  "Before paying",
  "Before visa",
];

export function BangladeshPreparation({
  countrySlug,
}: BangladeshPreparationProps) {
  const guidance = getBangladeshFundingPreparation(countrySlug);
  if (!guidance) return null;

  const items = getBangladeshPreparationItems();

  return (
    <article className="reading-panel rounded-[2rem] p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl">
          <span className="section-label">Bangladesh preparation</span>
          <h2 className="display-copy mt-4 text-3xl font-semibold">
            Build the sponsor file before the money has to move.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
            This is a preparation sequence, not a visa approval checklist. Keep
            the student&apos;s academic story, the family&apos;s funding story, and
            every payment receipt consistent and traceable.
          </p>
        </div>
        <span className="chip">Review by {guidance.reviewBy}</span>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className="rounded-[1.4rem] border border-[var(--line)] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            What the official route says
          </p>
          <p className="mt-3 text-sm leading-7">{guidance.evidenceRule}</p>
        </section>
        <section className="rounded-[1.4rem] border border-[var(--line)] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            Timing consequence
          </p>
          <p className="mt-3 text-sm leading-7">{guidance.timingRule}</p>
        </section>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {stages.map((stage) => (
          <section
            key={stage}
            className="rounded-[1.4rem] border border-[var(--line)] bg-white p-5"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              {stage}
            </h3>
            <ol className="mt-4 space-y-4">
              {items
                .filter((item) => item.stage === stage)
                .map((item) => (
                  <li key={item.id}>
                    <p className="text-sm font-semibold">{item.label}</p>
                    <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
                      {item.detail}
                    </p>
                  </li>
                ))}
            </ol>
          </section>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[1.3rem] border border-[var(--line)] bg-[var(--brand-soft)] p-4">
        <p className="text-xs leading-6 text-[var(--muted)]">
          Official rule checked {guidance.checkedAt}. Requirements can change and
          the visa authority or institution may ask for additional evidence.
        </p>
        <a
          href={guidance.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="cta-secondary cta-sm"
        >
          Open {guidance.sourceTitle} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
