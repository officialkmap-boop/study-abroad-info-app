"use client";

import { useRef, useState, useTransition } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import {
  priorityOptions,
  studyTracks,
  type PrioritySlug,
  type StudyTrackSlug,
} from "@/lib/decision-data";

gsap.registerPlugin(useGSAP);

type AdvisorPayload = {
  answer?: string;
  citations?: Array<{ label: string; url: string }>;
  confidence?: string;
  sourceCheckedAt?: string;
  mode?: string;
  notice?: string;
  remainingQuestions?: number;
  requestId?: string;
  error?: string;
};

export function AdvisorPanel() {
  const answerRef = useRef<HTMLDivElement | null>(null);
  const [question, setQuestion] = useState(
    "Compare Germany and Canada for a master's in my subject. I need to check the total first-year cost in BDT, realistic scholarship routes, and current visa and work evidence.",
  );
  const [cgpa, setCgpa] = useState("3.35/4.00");
  const [budget, setBudget] = useState("BDT 25 lakh or below");
  const [focus, setFocus] = useState("Masters");
  const [track, setTrack] = useState<StudyTrackSlug>("business");
  const [priority, setPriority] = useState<PrioritySlug>("affordability");
  const [answer, setAnswer] = useState<AdvisorPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-advisor-block]", {
          y: 18,
          autoAlpha: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "opacity,visibility,transform",
        });
      });
    },
    { scope: answerRef, dependencies: [answer, error], revertOnUpdate: true },
  );

  const submit = () => {
    startTransition(() => {
      void (async () => {
        setError(null);
        setAnswer(null);

        try {
          const response = await fetch("/api/advisor", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              question,
              profile: {
                cgpa,
                budget,
                focus: `${focus} - ${track} - ${priority}`,
              },
            }),
          });

          const payload = (await response.json()) as AdvisorPayload;

          if (!response.ok) {
            throw new Error(payload.error ?? "Advisor request failed.");
          }

          setAnswer(payload);
        } catch (submissionError) {
          setError(
            submissionError instanceof Error
              ? submissionError.message
              : "Something went wrong while generating the answer.",
          );
        }
      })();
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <section className="reading-panel rounded-[2rem] p-6 md:p-7">
        <h2 className="display-copy text-2xl font-semibold">
          Ask with your real decision context
        </h2>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          Name one or two destinations for source-linked research help. For an
          open-ended country choice, begin with Reality Check rather than asking
          this preview to rank countries from profile labels.
        </p>
        <p className="mt-4 rounded-[1.2rem] border border-[var(--line)] bg-white px-4 py-3 text-sm leading-7 text-[var(--muted)]">
          This is a source-linked preview for narrowing the next step. Do not
          enter passport, financial-account, or other sensitive personal details.
        </p>

        <div className="mt-6 space-y-4">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Your question
            </span>
            <textarea
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              rows={6}
              maxLength={1200}
              className="soft-field min-h-[10rem]"
            />
          </label>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-[var(--muted)]">
                CGPA
              </span>
              <input
                value={cgpa}
                onChange={(event) => setCgpa(event.target.value)}
                maxLength={120}
                className="soft-field"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-[var(--muted)]">
                Budget
              </span>
              <input
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
                maxLength={120}
                className="soft-field"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-[var(--muted)]">
                Target
              </span>
              <input
                value={focus}
                onChange={(event) => setFocus(event.target.value)}
                maxLength={120}
                className="soft-field"
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-[var(--muted)]">
                Study track
              </span>
              <select
                value={track}
                onChange={(event) =>
                  setTrack(event.target.value as StudyTrackSlug)
                }
                className="soft-field"
              >
                {studyTracks.map((option) => (
                  <option key={option.slug} value={option.slug}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-[var(--muted)]">
                Main priority
              </span>
              <select
                value={priority}
                onChange={(event) =>
                  setPriority(event.target.value as PrioritySlug)
                }
                className="soft-field"
              >
                {priorityOptions.map((option) => (
                  <option key={option.slug} value={option.slug}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <button
          type="button"
          onClick={submit}
          disabled={isPending}
          className="cta-primary mt-6 disabled:opacity-70"
        >
          {isPending ? "Thinking..." : "Get grounded guidance"}
        </button>
      </section>

      <section ref={answerRef} className="reading-panel rounded-[2rem] p-6 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="display-copy text-2xl font-semibold">Advisor answer</h2>
          {answer?.remainingQuestions !== undefined ? (
            <span className="chip">
              {answer.remainingQuestions} preview question(s) left today
            </span>
          ) : null}
        </div>

        <div className="mt-5 min-h-[24rem] rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
          {error ? (
            <p
              data-advisor-block
              className="whitespace-pre-wrap text-sm leading-7 text-[var(--danger)]"
            >
              {error}
            </p>
          ) : answer ? (
            <div className="space-y-5">
              <div
                data-advisor-block
                className="whitespace-pre-wrap text-sm leading-7 text-[var(--foreground)]"
              >
                {answer.answer}
              </div>
              <div data-advisor-block className="flex flex-wrap gap-3">
                {answer.confidence ? (
                  <span className="chip">Confidence: {answer.confidence}</span>
                ) : null}
                {answer.sourceCheckedAt ? (
                  <span className="chip">Official source check: {answer.sourceCheckedAt}</span>
                ) : null}
                {answer.mode ? (
                  <span className="chip">Mode: {answer.mode}</span>
                ) : null}
                {answer.requestId ? (
                  <span className="chip">Request ID: {answer.requestId.slice(0, 8)}</span>
                ) : null}
              </div>
              {answer.notice ? (
                <p
                  data-advisor-block
                  className="rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] px-4 py-3 text-sm leading-7 text-[var(--muted)]"
                >
                  {answer.notice}
                </p>
              ) : null}
              {answer.citations?.length ? (
                <div data-advisor-block>
                  <p className="text-sm font-semibold text-[var(--foreground)]">
                    Source cards used
                  </p>
                  <div className="mt-3 flex flex-col gap-2">
                    {answer.citations.map((citation) => (
                      <a
                        key={citation.url}
                        href={citation.url}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-[1.2rem] border border-[var(--line)] px-4 py-3 text-sm text-[var(--foreground)]"
                      >
                        {citation.label}
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="space-y-4 text-sm leading-7 text-[var(--muted)]">
              <p data-advisor-block>
                This assistant is here to help you reduce noise and choose a
                better starting point.
              </p>
              <p data-advisor-block>
                Treat the answer as a first-pass shortlist review, then open the
                cited source cards before you make a final call.
              </p>
              <p data-advisor-block>
                This feature is still a preview layer, so it should reduce noise,
                not replace your own reading of the destination and university pages.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
