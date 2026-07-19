import assert from "node:assert/strict";
import test from "node:test";
import { getLaunchCommunityPosts, getLaunchDestinationProfiles } from "@/lib/site-data";

test("public launch catalog contains only the five evidence-priority destinations", () => {
  assert.deepEqual(
    getLaunchDestinationProfiles().map((destination) => destination.slug),
    ["germany", "canada", "uk", "australia", "usa"],
  );
  assert.ok(
    getLaunchDestinationProfiles().every(
      (destination) => destination.evidence.length === 0,
    ),
  );
});

test("community signals stay inside the launch destination catalog", () => {
  const launchSlugs = new Set(
    getLaunchDestinationProfiles().map((destination) => destination.slug),
  );

  assert.ok(
    getLaunchCommunityPosts().every((post) => launchSlugs.has(post.destinationSlug)),
  );
  assert.ok(
    getLaunchCommunityPosts().every((post) => typeof post.sourceUrl === "string"),
  );
});
