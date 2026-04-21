import Link from "next/link";
import { MobileNavMenu } from "@/components/mobile-nav-menu";
import { hasSupabaseBrowserEnv } from "@/lib/supabase-config";
import { getSupabaseServerClient } from "@/lib/supabase-server";

const navItems = [
  { href: "/", label: "Start" },
  { href: "/destinations", label: "Countries" },
  { href: "/universities", label: "Universities" },
  { href: "/scholarships", label: "Scholarships" },
  { href: "/cost-planner", label: "Costs" },
  { href: "/shortlist", label: "Shortlist" },
];

export async function SiteHeader() {
  const authEnabled = hasSupabaseBrowserEnv();
  let userEmail: string | null = null;

  if (authEnabled) {
    const supabase = await getSupabaseServerClient();
    const {
      data: { user },
    } = (await supabase?.auth.getUser()) ?? { data: { user: null } };
    userEmail = user?.email ?? null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[rgba(247,244,238,0.9)] backdrop-blur-xl">
      <div className="page-shell py-4 md:py-5">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#2b2620_0%,#4a4037_100%)] text-sm font-bold text-white shadow-[0_12px_24px_rgba(29,20,10,0.12)]">
              SJ
            </div>
            <div>
              <p className="display-copy text-xl font-semibold">StudyJatra</p>
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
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

          <div className="hidden items-center gap-3 lg:flex">
            {authEnabled ? (
              userEmail ? (
                <>
                  <span className="chip max-w-[13rem] truncate">{userEmail}</span>
                  <Link href="/auth/logout" className="cta-secondary cta-sm">
                    Sign out
                  </Link>
                </>
              ) : (
                <Link href="/auth?next=/shortlist" className="cta-secondary cta-sm">
                  Sign in
                </Link>
              )
            ) : null}
            <Link href="/shortlist" className="cta-primary cta-sm">
              Build my shortlist
            </Link>
          </div>

          <MobileNavMenu
            authEnabled={authEnabled}
            navItems={navItems}
            userEmail={userEmail}
          />
        </div>
      </div>
    </header>
  );
}
