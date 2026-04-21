"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

type NavItem = {
  href: string;
  label: string;
};

type MobileNavMenuProps = {
  authEnabled: boolean;
  navItems: NavItem[];
  userEmail: string | null;
};

gsap.registerPlugin(useGSAP);

export function MobileNavMenu({
  authEnabled,
  navItems,
  userEmail,
}: MobileNavMenuProps) {
  const pathname = usePathname();

  return (
    <MobileNavMenuInner
      key={pathname}
      authEnabled={authEnabled}
      navItems={navItems}
      userEmail={userEmail}
    />
  );
}

function MobileNavMenuInner({
  authEnabled,
  navItems,
  userEmail,
}: MobileNavMenuProps) {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      if (!open) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-mobile-nav-backdrop]",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.18, ease: "power2.out" },
        );

        gsap.fromTo(
          "[data-mobile-nav-panel]",
          { y: -14, autoAlpha: 0, scale: 0.985 },
          { y: 0, autoAlpha: 1, scale: 1, duration: 0.28, ease: "power2.out" },
        );

        gsap.fromTo(
          "[data-mobile-nav-item]",
          { y: -8, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.2,
            stagger: 0.035,
            ease: "power2.out",
          },
        );
      });

      return () => {
        mm.revert();
      };
    },
    { scope: scopeRef, dependencies: [open], revertOnUpdate: true },
  );

  return (
    <div ref={scopeRef} className="relative self-start lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        className="mobile-nav-toggle"
        onClick={() => setOpen((current) => !current)}
      >
        {open ? "Close" : "Menu"}
      </button>

      {open ? (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className="mobile-nav-backdrop"
            data-mobile-nav-backdrop
            onClick={() => setOpen(false)}
          />
          <div
            id="mobile-nav-panel"
            data-mobile-nav-panel
            className="mobile-nav-panel p-3"
          >
            <div className="mb-3 flex items-center justify-between gap-3 px-1">
              <div data-mobile-nav-item>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Quick navigation
                </p>
                <p className="mt-1 text-sm text-[var(--foreground)]">
                  Move through the app without losing your place.
                </p>
              </div>
              <button
                type="button"
                className="mobile-nav-close"
                data-mobile-nav-item
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>

            <nav className="grid gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  data-mobile-nav-item
                  className="mobile-nav-link"
                  onClick={() => setOpen(false)}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">Open</span>
                </Link>
              ))}
            </nav>

            <div className="mt-3 grid gap-2">
              {authEnabled ? (
                userEmail ? (
                  <>
                    <div
                      data-mobile-nav-item
                      className="chip w-full justify-center"
                    >
                      {userEmail}
                    </div>
                    <Link
                      href="/auth/logout"
                      data-mobile-nav-item
                      className="cta-secondary cta-sm w-full"
                      onClick={() => setOpen(false)}
                    >
                      Sign out
                    </Link>
                  </>
                ) : (
                  <Link
                    href="/auth?next=/shortlist"
                    data-mobile-nav-item
                    className="cta-secondary cta-sm w-full"
                    onClick={() => setOpen(false)}
                  >
                    Sign in
                  </Link>
                )
              ) : null}
              <Link
                href="/shortlist"
                data-mobile-nav-item
                className="cta-primary cta-sm w-full"
                onClick={() => setOpen(false)}
              >
                Build my shortlist
              </Link>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
