import assert from "node:assert/strict";
import test from "node:test";
import { getPublicConsultancyProfiles } from "@/lib/site-data";

test("placeholder consultancy profiles never enter the public directory", () => {
  assert.deepEqual(getPublicConsultancyProfiles(), []);
});
