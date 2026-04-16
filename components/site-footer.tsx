import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] py-8">
      <div className="page-shell flex flex-col gap-4 text-sm text-[var(--muted)] md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="font-semibold text-[var(--foreground)]">Nexa Abroad</p>
          <p>
            Subject-first study planning, destination research, cost checking,
            student evidence, and consultancy discovery for Bangladeshi students.
          </p>
        </div>
        <nav className="flex flex-wrap gap-4">
          <Link href="/start">Start</Link>
          <Link href="/subjects">Subjects</Link>
          <Link href="/universities">Universities</Link>
          <Link href="/sources-and-method">Sources & method</Link>
          <Link href="/report">Report an issue</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/content-policy">Content policy</Link>
        </nav>
      </div>
    </footer>
  );
}
