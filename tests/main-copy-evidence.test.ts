import assert from "node:assert/strict";
import test from "node:test";

import { getMainCopy } from "../lib/main-copy";

test("public home copy does not promise unverified country or university matches", () => {
  const english = getMainCopy("en");
  const bangla = getMainCopy("bn");

  assert.equal(english.header.tagline, "Official-source decision planning");
  assert.match(english.home.title, /evidence-first plan/i);
  assert.doesNotMatch(english.home.title, /actually fit/i);
  assert.match(english.home.howItWorksBody, /current programme, cost, scholarship, and official-policy evidence/i);

  assert.equal(bangla.header.tagline, "অফিসিয়াল সোর্সভিত্তিক সিদ্ধান্ত পরিকল্পনা");
  assert.match(bangla.home.title, /প্রমাণভিত্তিক পরিকল্পনা/);
  assert.match(bangla.home.howItWorksBody, /প্রমাণ যাচাই/);
});
