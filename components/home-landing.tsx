"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { StudyPathFinder } from "@/components/study-path-finder";
import { type Locale } from "@/lib/locale";
import { getMainCopy } from "@/lib/main-copy";
import type { DestinationProfile } from "@/lib/site-data";

gsap.registerPlugin(useGSAP);

type HomeLandingProps = {
  destinations: DestinationProfile[];
  locale: Locale;
};

export function HomeLanding({ destinations, locale }: HomeLandingProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const copy = getMainCopy(locale);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-home-intro]", {
          y: 28,
          duration: 0.82,
          stagger: 0.08,
          ease: "power2.out",
        });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef },
  );

  return (
    <section ref={containerRef} className="relative overflow-hidden">
      <div className="grid-fade" />

      <div className="page-shell py-7 md:py-14">
        <section className="signal-panel overflow-hidden rounded-[2rem] px-4 py-5 sm:px-5 sm:py-6 md:rounded-[2.8rem] md:px-10 md:py-10">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:items-start 2xl:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)]">
            <div className="reading-measure" data-home-intro>
              <span className="section-label">{copy.home.badge}</span>
              <h1 className="display-copy mt-5 max-w-[13ch] text-[clamp(2.5rem,7vw,4.9rem)] font-semibold leading-[0.95] text-[var(--foreground)]">
                {copy.home.title}
              </h1>
              <p className="hero-subcopy mt-5 max-w-[58ch] text-[var(--ink-soft)]">
                {copy.home.intro}
              </p>
              <p className="mt-4 max-w-[56ch] text-sm leading-7 text-[var(--foreground)]/70">
                {copy.home.helper}
              </p>
            </div>

            <div data-home-intro>
              <StudyPathFinder destinations={destinations} locale={locale} />
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
