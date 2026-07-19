import { CommunityBrowser } from "@/components/community-browser";
import { MotionReveal } from "@/components/motion-reveal";
import { getLaunchCommunityPosts } from "@/lib/site-data";

export const metadata = {
  title: "Student evidence",
};

export default function CommunityPage() {
  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div data-motion-item data-motion-accent className="reading-panel rounded-[2rem] p-7 md:p-10">
            <span className="section-label">Student evidence</span>
            <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Read lived student signals without mistaking them for official policy.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--ink-soft)]">
              This is a read-only evidence shelf, not a live public forum. We only
              publish attributable public discussion after review, and keep it empty
              rather than presenting anonymous or untraceable anecdotes as evidence.
            </p>

            <div className="mt-8" data-motion-item>
              <CommunityBrowser posts={getLaunchCommunityPosts()} />
            </div>
          </div>
        </div>
      </section>
    </MotionReveal>
  );
}
