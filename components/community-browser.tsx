"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import type { CommunityPost } from "@/lib/site-data";

gsap.registerPlugin(useGSAP);

type CommunityBrowserProps = {
  posts: CommunityPost[];
};

export function CommunityBrowser({ posts }: CommunityBrowserProps) {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const [query, setQuery] = useState("");
  const [destination, setDestination] = useState("All destinations");
  const [postType, setPostType] = useState("All types");

  const destinations = useMemo(
    () => ["All destinations", ...new Set(posts.map((post) => post.destinationName))],
    [posts],
  );

  const postTypes = useMemo(
    () => ["All types", ...new Set(posts.map((post) => post.type))],
    [posts],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q);
      const matchesDestination =
        destination === "All destinations" || post.destinationName === destination;
      const matchesType = postType === "All types" || post.type === postType;

      return matchesQuery && matchesDestination && matchesType;
    });
  }, [destination, postType, posts, query]);

  const promotedCount = posts.filter((post) => post.promotedToEvidence).length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-community-card]", {
          y: 20,
          autoAlpha: 0,
          duration: 0.52,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "opacity,visibility,transform",
        });
      });
    },
    {
      scope: scopeRef,
      dependencies: [query, destination, postType],
      revertOnUpdate: true,
    },
  );

  if (posts.length === 0) {
    return (
      <section className="reading-panel rounded-[2rem] p-6 text-[var(--muted)]">
        No verified community signals are published yet. StudyJatra keeps this
        section empty rather than presenting unattributable anecdotes as student evidence.
      </section>
    );
  }

  return (
    <div ref={scopeRef} className="space-y-6">
      <section className="reading-panel rounded-[2rem] p-5 md:p-6">
        <div className="grid gap-4 lg:grid-cols-[1.3fr_0.8fr_0.8fr]">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Search posts
            </span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by question, concern, or keyword"
              className="soft-field"
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Destination
            </span>
            <select
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              className="soft-field"
            >
              {destinations.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Post type
            </span>
            <select
              value={postType}
              onChange={(event) => setPostType(event.target.value)}
              className="soft-field"
            >
              {postTypes.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="chip">{filtered.length} community signals</span>
          <span className="chip">{promotedCount} promoted into planning prompts</span>
          <span className="chip">Curated, read-only launch layer</span>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid gap-4">
          {filtered.map((post) => (
            <Link
              key={post.id}
              href={`/community/${post.slug}`}
              data-community-card
              className="panel-link rounded-[1.6rem] border border-[var(--line)] bg-white p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <span className="chip">{post.type}</span>
                  <span className="chip">{post.destinationName}</span>
                </div>
                <span className="text-sm font-semibold text-[var(--muted)]">
                  {post.createdAt}
                </span>
              </div>
              <h2 className="mt-4 text-xl font-semibold">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {post.summary}
              </p>
              <div className="mt-4 rounded-[1.3rem] border border-[var(--line)] bg-[var(--brand-soft)] px-4 py-3">
                <p className="text-sm leading-7 text-[var(--foreground)]">
                  {post.excerpt}
                </p>
              </div>
            </Link>
          ))}

          {filtered.length === 0 ? (
            <div className="reading-panel rounded-[2rem] p-6 text-[var(--muted)]">
              No evidence notes match the current filters.
            </div>
          ) : null}
        </div>

        <aside className="space-y-5">
          <section className="reading-panel rounded-[2rem] p-6">
            <h2 className="display-copy text-2xl font-semibold">
              What becomes a planning signal
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--ink-soft)]">
              <li>Repeat patterns that help students ask safer questions.</li>
              <li>Posts with enough detail to investigate timing, cost, or process context.</li>
              <li>Experiences that suggest where official verification is needed.</li>
            </ul>
          </section>

          <section className="reading-panel rounded-[2rem] p-6">
            <h2 className="display-copy text-2xl font-semibold">
              Evidence types
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {postTypes
                .filter((item) => item !== "All types")
                .map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
