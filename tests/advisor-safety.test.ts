import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

function readProjectFile(relativePath: string) {
  return readFileSync(path.join(process.cwd(), relativePath), "utf8");
}

test("advisor keeps launch answers deterministic and source-linked", () => {
  const advisorRoute = readProjectFile("app/api/advisor/route.ts");

  assert.doesNotMatch(advisorRoute, /GROQ_API_KEY|ENABLE_EXTERNAL_ADVISOR_MODEL/);
  assert.match(advisorRoute, /const mode = "source-linked-preview"/);
});
