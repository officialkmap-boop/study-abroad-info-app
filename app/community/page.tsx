import { CommunityBrowser } from "@/components/community-browser";
import { MotionReveal } from "@/components/motion-reveal";
import { communityPosts } from "@/lib/site-data";

export const metadata = {
  title: "Community",
};

export default function CommunityPage() {
  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div data-motion-item data-motion-accent className="reading-panel rounded-[2rem] p-7 md:p-10">
            <span className="section-label">Community</span>
            <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Read what other students are seeing, without losing the facts.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--ink-soft)]">
              The community stays public-read so students can learn fast, but each
              post still follows a structured format. That makes it easier to spot
              patterns, compare stories, and separate experience from official
              rules.
            </p>

            <div className="mt-8" data-motion-item>
              <CommunityBrowser posts={communityPosts} />
            </div>
          </div>
        </div>
      </section>
    </MotionReveal>
  );
}
