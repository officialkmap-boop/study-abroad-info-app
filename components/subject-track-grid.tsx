import Link from "next/link";
import {
  studyTracks,
  type StudyTrackSlug,
} from "@/lib/decision-data";

type SubjectTrackGridProps = {
  selectedTrack?: StudyTrackSlug;
  compact?: boolean;
};

export function SubjectTrackGrid({
  selectedTrack,
  compact = false,
}: SubjectTrackGridProps) {
  return (
    <div
      className={`grid gap-4 ${
        compact ? "md:grid-cols-2 xl:grid-cols-3" : "md:grid-cols-2 xl:grid-cols-4"
      }`}
    >
      {studyTracks.map((track) => {
        const isSelected = selectedTrack === track.slug;

        return (
          <Link
            key={track.slug}
            href={`/subjects/${track.slug}`}
            className={`reading-panel panel-link rounded-[1.8rem] p-5 ${
              isSelected ? "border-[rgba(21,86,70,0.32)] bg-[var(--brand-soft)]" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="section-label">{track.shortLabel}</span>
              {isSelected ? <span className="chip">Current</span> : null}
            </div>
            <h3 className="display-copy mt-4 text-2xl font-semibold">
              {track.label}
            </h3>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {track.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {track.subjectExamples.slice(0, compact ? 3 : 4).map((subject) => (
                <span key={subject} className="chip">
                  {subject}
                </span>
              ))}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
