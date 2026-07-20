import { notFound } from "next/navigation";
import { MotionReveal } from "@/components/motion-reveal";
import { isConsultancyDirectoryEnabled } from "@/lib/feature-flags";
import { getPublicConsultancyProfiles } from "@/lib/site-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ConsultancyDetailPage({ params }: PageProps) {
  if (!isConsultancyDirectoryEnabled()) {
    notFound();
  }

  const { slug } = await params;
  const consultancy = getPublicConsultancyProfiles().find((profile) => profile.slug === slug);

  if (!consultancy) {
    notFound();
  }

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
      <article data-motion-item data-motion-accent className="reading-panel mx-auto max-w-4xl rounded-[2rem] p-7 md:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="section-label">Consultancy profile</span>
          <span className="chip">{consultancy.verificationStatus}</span>
          <span className="chip">{consultancy.claimStatus}</span>
        </div>
        <h1 className="display-copy mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
          {consultancy.name}
        </h1>
        <p className="mt-4 text-base leading-8 text-[var(--muted)]">
          {consultancy.city} - {consultancy.feeRange}
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <section className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
              Countries served
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {consultancy.countriesServed.map((country) => (
                <span key={country} className="chip">
                  {country}
                </span>
              ))}
            </div>
          </section>
          <section className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
              Services
            </h2>
            <ul className="mt-4 space-y-2 text-sm leading-7">
              {consultancy.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-8 rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Evidence-backed notes
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-7">
            {consultancy.evidenceBackedNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>

        {consultancy.moderationFlags.length ? (
          <section className="mt-8 rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
              Moderation flags
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--danger)]">
              {consultancy.moderationFlags.map((flag) => (
                <li key={flag}>{flag}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <a
          href={consultancy.website}
          target="_blank"
          rel="noreferrer"
          className="cta-primary mt-8"
        >
          Open {consultancy.contactLabel}
        </a>
      </article>
    </section>
    </MotionReveal>
  );
}
