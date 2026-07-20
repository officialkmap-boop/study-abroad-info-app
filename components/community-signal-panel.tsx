import {
  aggregateCommunitySignal,
  getCommunityResearchSnapshot,
  type CommunitySignalTopic,
} from "@/lib/community-signal";

const topicLabels: Record<CommunitySignalTopic, string> = {
  "academic-experience": "Academic experience",
  "administration-and-support": "Administration and support",
  "employment-expectations": "Employment expectations",
  "financial-pressure": "Financial pressure",
  housing: "Housing",
  "student-life": "Student life",
};

const topics: CommunitySignalTopic[] = [
  "financial-pressure",
  "administration-and-support",
];

type CommunitySignalPanelProps = {
  entityName: string;
  entitySlug: string;
  entityType: "country" | "university";
};

export function CommunitySignalPanel({
  entityName,
  entitySlug,
  entityType,
}: CommunitySignalPanelProps) {
  const snapshot = getCommunityResearchSnapshot(entityType, entitySlug);
  if (!snapshot) return null;

  const signals = topics
    .map((topic) => aggregateCommunitySignal(topic, snapshot.observations))
    .filter((signal) => signal.sampleCount > 0);

  return (
    <section className="mt-10 rounded-[2.2rem] border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8" data-motion-item>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="section-label">Community research pilot</span>
          <h2 className="display-copy mt-4 text-3xl font-semibold">
            What people report about {entityName}
          </h2>
        </div>
        <span className="chip">Not an official fact</span>
      </div>

      <p className="mt-4 max-w-4xl text-sm leading-7 text-[var(--muted)]">
        StudyJatra collected {snapshot.collectedCount} Reddit threads from {snapshot.observationStart} to {snapshot.observationEnd}. Only topic-relevant, deduplicated observations enter a signal. Upvotes do not decide the result, and one author can count only once per topic.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {signals.map((signal) => (
          <article key={signal.topic} className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-semibold">{topicLabels[signal.topic]}</h3>
              <span className="chip">
                {signal.status === "limited-evidence" ? "Limited evidence" : `${signal.confidence} confidence`}
              </span>
            </div>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {signal.status === "limited-evidence"
                ? `Only ${signal.sampleCount} independent, relevant observations across ${signal.communities} communities qualified. No percentage or consensus is published.`
                : `${signal.sampleCount} independent observations across ${signal.communities} communities produced a ${signal.summaryLabel.replaceAll("-", " ")} pattern.`}
            </p>
            {signal.distribution ? (
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                <span className="rounded-lg bg-[var(--brand-soft)] p-2">Positive {signal.distribution.positive}%</span>
                <span className="rounded-lg bg-[var(--sand)] p-2">Mixed {signal.distribution.mixed}%</span>
                <span className="rounded-lg bg-[rgba(155,61,45,0.08)] p-2">Negative {signal.distribution.negative}%</span>
              </div>
            ) : null}
            <div className="mt-4 flex flex-wrap gap-2">
              {signal.observations.map((observation, index) => (
                <a
                  key={observation.id}
                  href={observation.url}
                  target="_blank"
                  rel="noreferrer"
                  className="chip text-[var(--brand)]"
                >
                  Source {index + 1} · {observation.community}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-5 rounded-[1.4rem] border border-dashed border-[var(--line)] bg-white/70 p-4 text-sm leading-7 text-[var(--muted)]">
        Community evidence can describe recurring experiences such as housing pressure or student support. It can never establish tuition, visa rules, legal work limits, deadlines, admission requirements, refunds, or scholarship values.
      </div>
    </section>
  );
}
