import Link from "next/link";

const navItems = [
  { href: "/", label: "Start" },
  { href: "/destinations", label: "Countries" },
  { href: "/universities", label: "Universities" },
  { href: "/scholarships", label: "Scholarships" },
  { href: "/cost-planner", label: "Costs" },
  { href: "/shortlist", label: "Shortlist" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[rgba(246,241,231,0.94)] backdrop-blur-xl">
      <div className="page-shell flex flex-wrap items-center justify-between gap-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--brand)] text-sm font-bold text-white">
            NA
          </div>
          <div>
            <p className="display-copy text-xl font-semibold">Nexa Abroad</p>
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              Decision-first study planning
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-semibold text-[var(--muted)] lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/shortlist" className="cta-primary cta-sm">
          Build my shortlist
        </Link>
      </div>
    </header>
  );
}
