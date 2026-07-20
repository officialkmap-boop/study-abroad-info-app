"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { type Locale } from "@/lib/locale";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type HomeLandingProps = {
  locale: Locale;
};

export function HomeLanding({ locale }: HomeLandingProps) {
  const containerRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-home-intro]", {
          y: 28,
          autoAlpha: 0,
          duration: 0.82,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "opacity,visibility,transform",
        });

        gsap.to("[data-home-visual]", {
          y: -34,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-home-visual]",
            start: "clamp(top 78%)",
            end: "clamp(bottom top)",
            scrub: 0.9,
          },
        });

        gsap.utils.toArray<HTMLElement>("[data-home-step]").forEach((step) => {
          gsap.from(step, {
            y: 38,
            autoAlpha: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "opacity,visibility,transform",
            scrollTrigger: {
              trigger: step,
              start: "clamp(top 88%)",
              once: true,
            },
          });
        });

        gsap.to("[data-home-orb]", {
          x: (index) => index % 2 === 0 ? 18 : -18,
          y: (index) => index % 2 === 0 ? -12 : 14,
          scale: 1.08,
          duration: 5.5,
          stagger: 0.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef },
  );

  return (
    <section ref={containerRef} className="premium-home relative overflow-hidden">
      <div className="grid-fade" />
      <div data-home-orb className="premium-orb premium-orb-one" />
      <div data-home-orb className="premium-orb premium-orb-two" />

      <div className="page-shell py-7 md:py-14">
        <section className="premium-hero signal-panel overflow-hidden rounded-[2rem] px-5 py-7 sm:px-7 md:rounded-[2.8rem] md:px-10 md:py-12">
          <div className="grid gap-10 xl:grid-cols-[minmax(0,0.96fr)_minmax(20rem,0.74fr)] xl:items-center">
            <div className="reading-measure" data-home-intro>
              <span className="section-label">
                {locale === "bn"
                  ? "বাংলাদেশি শিক্ষার্থী ও পরিবারের জন্য"
                  : "For Bangladeshi students and families"}
              </span>
              <h1 className="display-copy mt-5 max-w-[13ch] text-[clamp(2.65rem,7vw,5rem)] font-semibold leading-[0.95] text-[var(--foreground)]">
                {locale === "bn"
                  ? "আবেদন করার আগে আপনার পথটি বাস্তব কি না দেখুন।"
                  : "Build a source-backed cost plan and understand the risk before you apply anywhere."}
              </h1>
              <p className="hero-subcopy mt-5 max-w-[58ch] text-[var(--ink-soft)]">
                {locale === "bn"
                  ? "StudyJatra আপনার বিষয়, পরিবারের বাজেট, স্কলারশিপের প্রয়োজন ও প্রস্তুতির ভিত্তিতে কোন পথে আগে সময় দেওয়া যুক্তিযুক্ত তা দেখায়।"
                  : "StudyJatra turns your subject, family budget, scholarship dependency and readiness into a source-backed decision plan."}
              </p>
              <p className="mt-4 max-w-[56ch] text-sm leading-7 text-[var(--foreground)]/70">
                {locale === "bn"
                  ? "ভর্তি, ভিসা বা স্কলারশিপের কোনো নিশ্চয়তা নয়। আগে বাস্তবতা বুঝুন, তারপর আবেদন বা এজেন্টের কাছে যান।"
                  : "No admission, visa or scholarship promises. Understand the reality first, then decide whether to apply or seek human support."}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="/reality-check" className="cta-primary w-full sm:w-auto">
                  {locale === "bn" ? "আমার রিয়েলিটি চেক শুরু করুন" : "Start my Reality Check"}
                </Link>
                <Link href="/sources-and-method" className="cta-secondary w-full sm:w-auto">
                  {locale === "bn" ? "সোর্স ও পদ্ধতি দেখুন" : "See our sources"}
                </Link>
              </div>
            </div>

            <div data-home-intro data-home-visual className="premium-evidence-panel reading-panel rounded-[1.8rem] p-5 sm:p-6">
              <div className="decision-compass" aria-hidden="true">
                <span className="decision-compass-ring decision-compass-ring-one" />
                <span className="decision-compass-ring decision-compass-ring-two" />
                <span className="decision-compass-core">SJ</span>
                <span className="decision-compass-label decision-compass-cost">Cost</span>
                <span className="decision-compass-label decision-compass-risk">Risk</span>
                <span className="decision-compass-label decision-compass-fit">Fit</span>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
                {locale === "bn" ? "আপনি যা পাবেন" : "What you get"}
              </p>
              <div className="mt-5 space-y-4">
                {[
                  locale === "bn"
                    ? ["BDT-তে পুরো টাকা", "টিউশন নয়, প্রথম বছরের মোট খরচের রেঞ্জ দেখুন।"]
                    : ["A verified-input BDT plan", "Build a first-year plan from current fees and city costs, not tuition alone."],
                  locale === "bn"
                    ? ["স্কলারশিপের বাস্তবতা", "যেখানে ফান্ডিং ছাড়া পরিকল্পনা ভেঙে যেতে পারে, তা পরিষ্কার দেখুন।"]
                    : ["Scholarship reality", "See when funding is essential rather than a nice headline."],
                  locale === "bn"
                    ? ["পরিবারের জন্য ব্যাখ্যা", "দেশ, খরচ ও ঝুঁকি নিয়ে বাসায় কথা বলার সহজ ভাষা।"]
                    : ["A family-ready explanation", "Plain language for discussing country, cost and risk at home."],
                  locale === "bn"
                    ? ["অফিশিয়াল সোর্স", "প্রতিটি পথ থেকে প্রাসঙ্গিক অফিসিয়াল তথ্যের লিংক।"]
                    : ["Official-source links", "Relevant official sources attached to each route."],
                ].map(([title, body]) => (
                  <div key={title} className="premium-feature-card rounded-[1.25rem] border border-[var(--line)] bg-white/70 p-4">
                    <p className="font-semibold">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{body}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-[1.25rem] border border-[rgba(176,77,52,0.14)] bg-[rgba(176,77,52,0.055)] p-4 text-sm leading-6 text-[var(--foreground)]">
                {locale === "bn"
                  ? "আমরা এখনো কোনো কনসালটেন্সি তালিকা বা পেইড রাউটিং দেখাচ্ছি না। সিদ্ধান্তটি আগে আপনার হওয়া উচিত।"
                  : "We do not show a consultancy directory or paid routing here. The decision should belong to you before it belongs to a seller."}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-7 grid gap-4 md:grid-cols-3">
          {[
            [
              locale === "bn" ? "১. প্রোফাইল" : "1. Profile",
              locale === "bn" ? "বিষয়, ডিগ্রি স্তর, বাজেট ও প্রস্তুতি দিন।" : "Tell us your subject, level, budget and readiness.",
            ],
            [
              locale === "bn" ? "২. বাস্তবতা" : "2. Reality",
              locale === "bn" ? "কোন পথ বাস্তব, সতর্ক বা আর্থিকভাবে ঝুঁকিপূর্ণ দেখুন।" : "See which routes are realistic, careful or financially risky.",
            ],
            [
              locale === "bn" ? "৩. সিদ্ধান্ত" : "3. Decide",
              locale === "bn" ? "সোর্স দেখে পরিবারকে নিয়ে পরের পদক্ষেপ ঠিক করুন।" : "Use the sources and decide the next step with your family.",
            ],
          ].map(([title, body]) => (
            <article key={title} data-home-step className="premium-step-card reading-panel rounded-[1.55rem] p-5">
              <p className="text-sm font-semibold text-[var(--brand)]">{title}</p>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{body}</p>
            </article>
          ))}
        </section>
      </div>
    </section>
  );
}
