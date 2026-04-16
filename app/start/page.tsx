import Link from "next/link";
import { MotionReveal } from "@/components/motion-reveal";
import { StudyPathFinder } from "@/components/study-path-finder";
import { SubjectTrackGrid } from "@/components/subject-track-grid";
import { destinationProfiles } from "@/lib/site-data";

export const metadata = {
  title: "Start here",
  description:
    "Begin with your subject, budget, and future goal before comparing study-abroad destinations from Bangladesh.",
};

export default function StartPage() {
  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <article className="reading-panel rounded-[2.2rem] p-7 md:p-10" data-motion-item data-motion-accent>
            <span className="section-label">Start here</span>
            <h1 className="display-copy mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
              Use a calmer process before you choose a country.
            </h1>
            <p className="hero-subcopy mt-5">
              Most weak study-abroad decisions start the same way: too many tabs,
              too much brand chasing, and not enough honesty about budget,
              subject fit, or what happens after graduation. This page is built
              to slow that down.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "1. Pick the path",
                  text: "Start with UG, Masters, PhD, or Other, then choose the subject lane you actually care about.",
                },
                {
                  title: "2. Test the budget",
                  text: "Keep the total annual BDT story visible before you fall in love with a ranking.",
                },
                {
                  title: "3. Share with family",
                  text: "Shortlist only the options that still make sense when your sponsor or family asks hard questions.",
                },
              ].map((item) => (
                <section
                  key={item.title}
                  className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5"
                >
                  <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                    {item.text}
                  </p>
                </section>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shortlist" className="cta-primary">
                Open shortlist page
              </Link>
              <Link href="/subjects" className="cta-secondary">
                Browse study tracks
              </Link>
            </div>
          </article>

          <div data-motion-item>
            <StudyPathFinder destinations={destinationProfiles} />
          </div>
        </div>

        <section className="mt-12" data-motion-item>
          <div className="mb-6 max-w-3xl">
            <span className="section-label">Study tracks</span>
            <h2 className="display-copy mt-4 text-4xl font-semibold tracking-tight">
              Choose the subject lane first. Rankings make more sense after that.
            </h2>
            <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
              A university that is strong for MBA may not be the right pick for
              engineering. A country that works for CSE may not be worth the same
              effort for humanities. This app now treats those as different
              journeys on purpose.
            </p>
          </div>
          <SubjectTrackGrid />
        </section>
      </section>
    </MotionReveal>
  );
}
