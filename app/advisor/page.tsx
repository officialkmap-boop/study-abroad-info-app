import { MotionReveal } from "@/components/motion-reveal";
import { AdvisorPanel } from "@/components/advisor-panel";

export const metadata = {
  title: "Advisor",
};

export default function AdvisorPage() {
  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="mb-8 max-w-3xl" data-motion-item data-motion-accent>
          <span className="section-label">Advisor</span>
          <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Ask for a shortlist, a comparison, or the next thing your family should verify.
          </h1>
          <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
            Use the advisor when the research starts feeling noisy. It should
            point you toward the right countries, universities, and official
            sources, not replace them.
          </p>
        </div>
        <div data-motion-item>
          <AdvisorPanel />
        </div>
      </section>
    </MotionReveal>
  );
}
