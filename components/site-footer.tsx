import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] py-8">
      <div className="page-shell leaderboard-row grid gap-5 rounded-[1.45rem] p-4 text-sm text-[var(--muted)] sm:p-5 md:rounded-[1.8rem] md:p-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div className="space-y-2">
          <p className="font-semibold text-[var(--foreground)]">StudyJatra</p>
          <p>
            A decision-first study-abroad workspace for Bangladeshi students and
            families comparing countries, universities, costs, and realistic next
            steps.
          </p>
        </div>

        <nav className="grid gap-2 sm:flex sm:flex-wrap sm:gap-4 lg:flex-col lg:gap-2">
          <Link href="/">Start</Link>
          <Link href="/destinations">Countries</Link>
          <Link href="/universities">Universities</Link>
          <Link href="/shortlist">Shortlist</Link>
          <Link href="/subjects">Subjects</Link>
          <Link href="/community">Student evidence</Link>
          <Link href="/reality-check">Reality Check</Link>
        </nav>

        <div className="space-y-2">
          <nav className="grid gap-2 sm:flex sm:flex-wrap sm:gap-4 lg:flex-col lg:gap-2">
            <Link href="/sources-and-method">Sources & method</Link>
            <Link href="/report">Report an issue</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/content-policy">Content policy</Link>
          </nav>
          <p className="max-w-xs text-xs leading-5 text-[var(--muted)]">
            Pass books forward with BoiChakra Campus—free to explore for students who share,
            borrow, and learn together.
          </p>
          <a
            href="https://boichakra.bandb.academy/?source=studyjatra&campaign=more-from-aborton"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-secondary cta-sm mt-2 w-fit"
          >
            A product of Aborton ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
