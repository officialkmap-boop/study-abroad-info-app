import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-shell py-20 md:py-28">
      <div className="reading-panel mx-auto max-w-3xl rounded-[2rem] p-8 md:p-10">
        <span className="section-label">Not found</span>
        <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          The page you wanted is not available.
        </h1>
        <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
          Try the destination explorer, scholarship finder, or the sources page
          to continue your research.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/destinations" className="cta-primary">
            Explore destinations
          </Link>
          <Link href="/sources-and-method" className="cta-secondary">
            Sources and method
          </Link>
        </div>
      </div>
    </section>
  );
}
