import { consultancyClaims } from "@/lib/launch-ops";

export const metadata = {
  title: "Admin Consultancies",
  robots: { index: false, follow: false },
};

export default function AdminConsultanciesPage() {
  return (
    <section className="page-shell py-12 md:py-16">
      <div className="mb-8 max-w-3xl">
        <span className="section-label">Consultancy claims</span>
        <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Track verification state before consultancy claims appear trustworthy.
        </h1>
        <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
          Public listings can be useful before monetization, but verification and
          evidence review need a clear internal workflow first.
        </p>
      </div>

      <div className="space-y-4">
        {consultancyClaims.length ? consultancyClaims.map((claim) => (
          <article key={claim.id} className="reading-panel rounded-[2rem] p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="chip">{claim.city}</span>
                </div>
                <h2 className="display-copy mt-4 text-2xl font-semibold">
                  {claim.consultancy}
                </h2>
              </div>
              <span className="chip">{claim.status}</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Updated {claim.updatedAt}
            </p>
            <div className="mt-4 rounded-[1.3rem] border border-[var(--line)] bg-white p-4">
              <p className="text-sm leading-7 text-[var(--foreground)]">{claim.note}</p>
            </div>
          </article>
        )) : (
          <p className="reading-panel rounded-[2rem] p-6 text-[var(--muted)]">
            No verified consultancy claims are stored. Keep the optional directory
            disabled until real evidence can be reviewed.
          </p>
        )}
      </div>
    </section>
  );
}
