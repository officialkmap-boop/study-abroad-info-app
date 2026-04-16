import { MotionReveal } from "@/components/motion-reveal";
import { ScholarshipExplorer } from "@/components/scholarship-explorer";
import { scholarshipListings } from "@/lib/site-data";

export const metadata = {
  title: "Scholarships",
};

export default function ScholarshipsPage() {
  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="mb-8 max-w-3xl" data-motion-item data-motion-accent>
          <span className="section-label">Scholarship finder</span>
          <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Filter scholarships by destination, degree, and fit.
          </h1>
          <p className="mt-4 text-lg leading-8 text-[var(--ink-soft)]">
            Start with scholarship routes that actually match your destination and
            study level, then open the official source before you move forward.
          </p>
        </div>
        <div data-motion-item>
          <ScholarshipExplorer scholarships={scholarshipListings} />
        </div>
      </section>
    </MotionReveal>
  );
}
