import Link from "next/link";
import { AuthGoogleButton } from "@/components/auth-google-button";
import { MotionReveal } from "@/components/motion-reveal";
import { hasAuthConfiguration } from "@/lib/auth";
import { hasSupabaseBrowserEnv } from "@/lib/supabase-config";

type AuthPageProps = {
  searchParams?: Promise<{
    disabled?: string;
    error?: string;
    next?: string;
  }>;
};

export const metadata = {
  title: "Sign in",
};

export default async function AuthPage({ searchParams }: AuthPageProps) {
  const resolvedSearchParams = await searchParams;
  const nextPath = resolvedSearchParams?.next || "/shortlist";
  const authEnabled = hasAuthConfiguration() || hasSupabaseBrowserEnv();

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="mx-auto max-w-3xl" data-motion-item data-motion-accent>
          <span className="section-label">Account</span>
          <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Sign in when you want shortlist sync and admin access.
          </h1>
          <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
            Public browsing stays open. Sign-in is mainly for cloud-synced shortlist
            state and gated launch operations.
          </p>
        </div>

        <div className="reading-panel mx-auto mt-8 max-w-3xl rounded-[2rem] p-6 md:p-8" data-motion-item>
          {resolvedSearchParams?.error ? (
            <p className="rounded-[1.2rem] border border-[var(--line)] bg-white px-4 py-3 text-sm leading-7 text-[var(--danger)]">
              {resolvedSearchParams.error}
            </p>
          ) : null}

          {!authEnabled || resolvedSearchParams?.disabled ? (
            <p className="rounded-[1.2rem] border border-[var(--line)] bg-white px-4 py-3 text-sm leading-7 text-[var(--muted)]">
              Cloud sign-in is not enabled on this deployment yet. Configure the
              Hostever database, Better Auth secret, and Google OAuth credentials
              first, then this page will activate.
            </p>
          ) : (
            <div className="space-y-5">
              <p className="text-sm leading-7 text-[var(--muted)]">
                Continue with Google to unlock account-backed sync and authenticated
                admin access where it is allowed for your email.
              </p>
              {hasAuthConfiguration() ? (
                <AuthGoogleButton callbackURL={nextPath} />
              ) : (
                <Link
                  href={{
                    pathname: "/auth/login",
                    query: { next: nextPath },
                  }}
                  className="cta-primary"
                >
                  Continue with Google
                </Link>
              )}
            </div>
          )}
        </div>
      </section>
    </MotionReveal>
  );
}
