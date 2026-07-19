import assert from "node:assert/strict";
import test from "node:test";

import { approveCurrentSourceSnapshot } from "@/lib/source-review";

test("human source approval records only the successful current hash", () => {
  const approved = approveCurrentSourceSnapshot(
    {
      id: "uk-student-visa",
      status: "ok",
      changeState: "changed" as const,
      contentHash: "new-current-hash",
      reviewedContentHash: "old-reviewed-hash",
    },
    "2026-07-20T12:00:00.000Z",
  );

  assert.equal(approved.reviewedContentHash, "new-current-hash");
  assert.equal(approved.reviewedAt, "2026-07-20T12:00:00.000Z");
});

test("human source approval refuses failed and already-current checks", () => {
  assert.throws(
    () =>
      approveCurrentSourceSnapshot(
        {
          id: "uk-student-visa",
          status: "error",
          changeState: "check-failed",
          contentHash: "previous-hash",
        },
        "2026-07-20T12:00:00.000Z",
      ),
    /no successful current content hash/i,
  );
  assert.throws(
    () =>
      approveCurrentSourceSnapshot(
        {
          id: "uk-student-visa",
          status: "ok",
          changeState: "unchanged",
          contentHash: "current-hash",
          reviewedContentHash: "current-hash",
        },
        "2026-07-20T12:00:00.000Z",
      ),
    /only initial or changed checks/i,
  );
});
