export type ReviewableSourceSnapshot = {
  changeState?: "changed" | "unchanged" | "initial" | "check-failed";
  contentHash?: string;
  id: string;
  reviewedAt?: string;
  reviewedContentHash?: string;
  status: string;
};

export function approveCurrentSourceSnapshot<
  T extends ReviewableSourceSnapshot,
>(
  snapshot: T,
  reviewedAt: string,
): T & Pick<ReviewableSourceSnapshot, "reviewedAt" | "reviewedContentHash"> {
  if (!snapshot.contentHash || snapshot.status !== "ok") {
    throw new Error(
      `${snapshot.id} has no successful current content hash to approve. Re-run or investigate the check instead.`,
    );
  }

  if (snapshot.changeState !== "initial" && snapshot.changeState !== "changed") {
    throw new Error(
      `${snapshot.id} is ${snapshot.changeState ?? "not reviewable"}; only initial or changed checks need hash approval.`,
    );
  }

  return {
    ...snapshot,
    reviewedAt,
    reviewedContentHash: snapshot.contentHash,
  };
}
