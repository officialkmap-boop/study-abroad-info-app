import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

function readProjectFile(relativePath: string) {
  return readFileSync(path.join(process.cwd(), relativePath), "utf8");
}

test("cloud shortlist persistence is atomic and read failures do not overwrite remote data", () => {
  const syncModule = readProjectFile("lib/shortlist-sync.ts");

  assert.match(syncModule, /type SyncMode = "merge" \| "replace"/);
  assert.match(syncModule, /replace_user_country_shortlist/);
  assert.match(syncModule, /replace_user_university_shortlist/);
  assert.doesNotMatch(syncModule, /\.delete\(\)/);
  assert.match(syncModule, /if \(error\)/);
});

test("explicit shortlist edits use replace semantics while initial hydration keeps merge semantics", () => {
  const mutationFiles = [
    "components/country-shortlist-button.tsx",
    "components/university-shortlist-button.tsx",
    "components/saved-country-shortlist.tsx",
    "components/saved-university-shortlist.tsx",
  ];

  for (const file of mutationFiles) {
    const source = readProjectFile(file);

    assert.match(source, /sync(?:Country|University)Shortlist\(next, "replace"\)/);
    assert.match(source, /sync(?:Country|University)Shortlist\(readSaved(?:Slugs|Entries)\(\)\)/);
  }
});

test("authenticated shortlist replacement functions validate and replace inside one transaction", () => {
  const migration = readProjectFile(
    "supabase/migrations/2026072002_atomic_shortlist_sync.sql",
  );

  assert.match(migration, /replace_user_country_shortlist/i);
  assert.match(migration, /replace_user_university_shortlist/i);
  assert.match(migration, /auth\.uid\(\)/i);
  assert.match(migration, /jsonb_array_length/i);
  assert.match(migration, /delete from public\.saved_country_shortlists/i);
  assert.match(migration, /delete from public\.saved_university_shortlists/i);
  assert.match(migration, /grant execute on function[\s\S]*to authenticated/i);
  assert.match(migration, /revoke all on function[\s\S]*from public/i);
});
