import { moderationQueue } from "@/lib/launch-ops";

export const metadata = {
  title: "Admin Community",
  robots: { index: false, follow: false },
};

export default function AdminCommunityPage() {
  return (
    <section className="page-shell py-12 md:py-16">
      <div className="mb-8 max-w-3xl">
        <span className="section-label">Moderation queue</span>
        <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Review community posts before they influence public evidence.
        </h1>
        <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
          Community posts can inform students, but only reviewed, well-sourced
          content should graduate into the destination evidence layer.
        </p>
      </div>

      <div className="space-y-4">
        {moderationQueue.map((item) => (
          <article key={item.id} className="reading-panel rounded-[2rem] p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="chip">{item.destination}</span>
                  <span className="chip">{item.type}</span>
                </div>
                <h2 className="display-copy mt-4 text-2xl font-semibold">
                  {item.title}
                </h2>
              </div>
              <span className="chip">{item.status}</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Submitted {item.submittedAt}
            </p>
            <div className="mt-4 rounded-[1.3rem] border border-[var(--line)] bg-white p-4">
              <p className="text-sm leading-7 text-[var(--foreground)]">{item.action}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
