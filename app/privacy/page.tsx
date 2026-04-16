export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <section className="page-shell py-12 md:py-16">
      <article className="reading-panel mx-auto max-w-4xl rounded-[2rem] p-8">
        <h1 className="display-copy text-4xl font-semibold tracking-tight">
          Privacy
        </h1>
        <div className="mt-6 space-y-5 text-[var(--muted)]">
          <p className="leading-8">
            Nexa Abroad should collect only the information needed to support
            accounts, moderation, user reports, and bounded advisor requests.
          </p>
          <p className="leading-8">
            Public evidence and community content should be handled with clear
            moderation, removal, and correction paths. If you believe a public
            reference or post should be removed, use the report flow so the team
            can review it quickly.
          </p>
          <p className="leading-8">
            Sensitive personal data should not be required for browsing the main
            destination, scholarship, or consultancy pages.
          </p>
        </div>
      </article>
    </section>
  );
}
