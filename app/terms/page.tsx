export const metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <section className="page-shell py-12 md:py-16">
      <article className="reading-panel mx-auto max-w-4xl rounded-[2rem] p-8">
        <h1 className="display-copy text-4xl font-semibold tracking-tight">
          Terms
        </h1>
        <div className="mt-6 space-y-5 text-[var(--muted)]">
          <p className="leading-8">
            The platform is meant to support research and planning. Students
            should still verify official rules, deadlines, and visa conditions
            before making a final legal or financial decision.
          </p>
          <p className="leading-8">
            Community evidence is shown to help students understand lived
            experience, but it should not be treated as official policy unless a
            source card says so.
          </p>
          <p className="leading-8">
            Consultancy profiles may include verification state, claim state,
            and evidence-backed notes. That visibility does not guarantee a
            business outcome, and users should do their own final checks.
          </p>
        </div>
      </article>
    </section>
  );
}
