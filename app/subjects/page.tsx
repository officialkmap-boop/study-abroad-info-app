import Link from "next/link";
import { MotionReveal } from "@/components/motion-reveal";
import { SubjectTrackGrid } from "@/components/subject-track-grid";

export const metadata = {
  title: "Study tracks",
  description:
    "Explore study-abroad paths by subject so Bangladeshi students can compare countries and universities more realistically.",
};

export default function SubjectsPage() {
  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="max-w-4xl" data-motion-item data-motion-accent>
          <span className="section-label">Study tracks</span>
          <h1 className="display-copy mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
            Subject-first pages for the way students actually search.
          </h1>
          <p className="hero-subcopy mt-5">
            Students rarely begin with &quot;show me all countries.&quot; They begin with
            something specific: BBA, MBA, CSE, EEE, Public Health, Economics,
            English. These track pages help the app explain why subject ranking,
            cost, and career outcome need to be judged together.
          </p>
        </div>

        <section className="mt-10" data-motion-item>
          <SubjectTrackGrid />
        </section>

        <section className="mt-12 grid gap-5 lg:grid-cols-3" data-motion-item>
          {[
            {
              title: "Overall rank is not enough",
              text: "A famous university can still be the wrong decision if the subject fit is weak or the cost story breaks the family budget.",
            },
            {
              title: "Subject strength matters more",
              text: "For MBA, employer signal and ROI matter differently than they do for BBA. For engineering and CSE, university reputation alone is not the whole story either.",
            },
            {
              title: "Outcome decides value",
              text: "The app now treats cost, legal work, and post-study outcomes as part of subject choice, not as separate afterthoughts.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="reading-panel rounded-[1.9rem] p-6"
            >
              <h2 className="display-copy text-2xl font-semibold">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {item.text}
              </p>
            </article>
          ))}
        </section>

        <div className="mt-10 flex flex-wrap gap-3" data-motion-item>
          <Link href="/start" className="cta-primary">
            Start with my path
          </Link>
          <Link href="/destinations" className="cta-secondary">
            Browse all destinations
          </Link>
        </div>
      </section>
    </MotionReveal>
  );
}
