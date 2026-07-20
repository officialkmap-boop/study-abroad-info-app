import { createHash } from "node:crypto";

export type SnapshotStatus = "ok" | `http-${number}` | "error" | "pending";

export type SnapshotVersionInput = {
  content: string;
  previousContentHash?: string;
  reviewedContentHash?: string;
  status: SnapshotStatus;
};

export type SnapshotVersion = {
  changeState: "changed" | "unchanged" | "initial" | "check-failed";
  contentHash: string;
  lastSuccessfulStatus: "ok" | "preserved";
};

type OfficialSourceResponse = {
  keywords: string[];
  text: string;
  title: string;
};

const blockedResponseSignals = [
  "access denied",
  "attention required",
  "captcha",
  "just a moment",
  "radware page",
  "request blocked",
];

export function hasBlockedResponseSignal(value: string) {
  const normalized = value.replace(/\s+/g, " ").trim().toLowerCase();

  return blockedResponseSignals.some((signal) => normalized.includes(signal));
}

export function isValidOfficialSourceResponse({
  keywords,
  text,
  title,
}: OfficialSourceResponse) {
  const normalized = `${title} ${text}`.replace(/\s+/g, " ").trim().toLowerCase();

  return Boolean(normalized) &&
    !hasBlockedResponseSignal(normalized) &&
    keywords.some((keyword) => normalized.includes(keyword.toLowerCase()));
}

export function createContentHash(content: string) {
  return createHash("sha256")
    .update(content.replace(/\s+/g, " ").trim())
    .digest("hex");
}

export function buildSnapshotVersion({
  content,
  previousContentHash,
  reviewedContentHash,
  status,
}: SnapshotVersionInput): SnapshotVersion {
  if (status !== "ok") {
    return {
      changeState: "check-failed",
      contentHash: previousContentHash ?? "",
      lastSuccessfulStatus: "preserved",
    };
  }

  const contentHash = createContentHash(content);

  if (!reviewedContentHash) {
    return { changeState: "initial", contentHash, lastSuccessfulStatus: "ok" };
  }

  return {
    changeState: contentHash === reviewedContentHash ? "unchanged" : "changed",
    contentHash,
    lastSuccessfulStatus: "ok",
  };
}
