import { notFound } from "next/navigation";
import { getCommunityPostBySlug } from "@/lib/site-data";

type PageProps = {
  params: Promise<{ postId: string }>;
};

export default async function CommunityPostPage({ params }: PageProps) {
  const { postId } = await params;
  const post = getCommunityPostBySlug(postId);

  if (!post) {
    notFound();
  }

  return (
    <section className="page-shell py-12 md:py-16">
      <article className="reading-panel mx-auto max-w-4xl rounded-[2rem] p-7 md:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="section-label">Student evidence</span>
          <span className="chip">{post.type}</span>
          <span className="chip">{post.destinationName}</span>
          <span className="chip">{post.moderationStatus}</span>
        </div>
        <h1 className="display-copy mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-sm text-[var(--muted)]">
          Community signal from a public thread, not an official fact - {post.createdAt}
        </p>
        <p className="mt-6 text-lg leading-8 text-[var(--foreground)]">
          {post.excerpt}
        </p>
        <p className="mt-6 text-base leading-8 text-[var(--muted)]">
          {post.summary}
        </p>
        <div className="mt-8 rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
          <p className="text-sm leading-7 text-[var(--muted)]">
            Source trail: {post.authorHandle} · reviewed for destination evidence:{" "}
            {post.promotedToEvidence ? "Yes" : "Not yet"}
          </p>
        </div>
      </article>
    </section>
  );
}
