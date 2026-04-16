import { MotionReveal } from "@/components/motion-reveal";
import { CostPlanner } from "@/components/cost-planner";
import { destinationProfiles } from "@/lib/site-data";

export const metadata = {
  title: "Cost Planner",
};

export default function CostPlannerPage() {
  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="mb-8 max-w-3xl" data-motion-item data-motion-accent>
          <span className="section-label">Cost planner</span>
          <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Pressure-test the family budget before you fall in love with a destination.
          </h1>
          <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
            Use this page to see which countries still make sense once the cost
            is translated into BDT and matched against your likely study track.
          </p>
        </div>
        <div data-motion-item>
          <CostPlanner destinations={destinationProfiles} />
        </div>
      </section>
    </MotionReveal>
  );
}
