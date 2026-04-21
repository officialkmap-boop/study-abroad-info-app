export const metadata = { title: "Content Policy" };

export default function ContentPolicyPage() {
  return (
    <section className="page-shell py-12 md:py-16">
      <article className="reading-panel mx-auto max-w-4xl rounded-[2rem] p-8">
        <h1 className="display-copy text-4xl font-semibold tracking-tight">
          Content policy
        </h1>
        <div className="mt-6 space-y-5 text-[var(--muted)]">
          <p className="leading-8">
            Official facts, scholarship details, and process rules should be
            source-backed. Student evidence may describe lived experience, but
            it should never be presented as an official rule without
            verification.
          </p>
          <p className="leading-8">
            The moderation flow should reject unsafe claims, personal attacks,
            unsupported allegations, and copied content that cannot be verified.
          </p>
          <p className="leading-8">
            Complaints or correction requests need usable detail to remain visible.
            Destination pages may show reviewed evidence only after moderation
            and freshness checks.
          </p>
        </div>
      </article>
    </section>
  );
}
