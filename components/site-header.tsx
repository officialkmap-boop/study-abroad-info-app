import { LanguageToggle } from "@/components/language-toggle";
import Link from "next/link";
import { MobileNavMenu } from "@/components/mobile-nav-menu";
import { getAuthSession, hasAuthConfiguration } from "@/lib/auth";
import { type Locale } from "@/lib/locale";
import { getMainCopy } from "@/lib/main-copy";
import { hasSupabaseBrowserEnv } from "@/lib/supabase-config";
import { getSupabaseServerClient } from "@/lib/supabase-server";

type SiteHeaderProps = {
  locale: Locale;
};

export async function SiteHeader({ locale }: SiteHeaderProps) {
  const copy = getMainCopy(locale);
  const navItems = [
    { href: "/reality-check", label: locale === "bn" ? "রিয়েলিটি চেক" : "Reality Check" },
    { href: "/destinations", label: copy.nav.countries },
    { href: "/scholarships", label: copy.nav.scholarships },
    { href: "/cost-planner", label: copy.nav.costs },
    { href: "/sources-and-method", label: locale === "bn" ? "সোর্স" : "Sources" },
  ];
  const authEnabled = hasAuthConfiguration() || hasSupabaseBrowserEnv();
  let userEmail: string | null = null;

  if (hasAuthConfiguration()) {
    const session = await getAuthSession();
    userEmail = session?.user.email ?? null;
  } else if (hasSupabaseBrowserEnv()) {
    const supabase = await getSupabaseServerClient();
    const {
      data: { user },
    } = (await supabase?.auth.getUser()) ?? { data: { user: null } };
    userEmail = user?.email ?? null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[rgba(247,244,238,0.9)] backdrop-blur-xl">
      <div className="page-shell py-4 md:py-5">
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 lg:flex lg:justify-between">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#2b2620_0%,#4a4037_100%)] text-sm font-bold text-white shadow-[0_12px_24px_rgba(29,20,10,0.12)]">
              SJ
            </div>
            <div className="min-w-0">
              <p className="display-copy truncate text-lg font-semibold sm:text-xl">
                StudyJatra
              </p>
              <p className="hidden text-xs uppercase tracking-[0.14em] text-[var(--muted)] sm:block">
                {copy.header.tagline}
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
            <LanguageToggle locale={locale} />
            {authEnabled ? (
              userEmail ? (
                <>
                  <span className="chip max-w-[13rem] truncate">{userEmail}</span>
                  <Link href="/auth/logout" className="cta-secondary cta-sm">
                    {copy.header.signOut}
                  </Link>
                </>
              ) : (
                <Link href="/auth?next=/shortlist" className="cta-secondary cta-sm">
                  {copy.header.signIn}
                </Link>
              )
            ) : null}
            <Link href="/reality-check" className="cta-primary cta-sm">
              {locale === "bn" ? "শুরু করুন" : "Start check"}
            </Link>
          </div>

          <MobileNavMenu
            authEnabled={authEnabled}
            locale={locale}
            navItems={navItems}
            userEmail={userEmail}
          />
        </div>
      </div>
    </header>
  );
}
