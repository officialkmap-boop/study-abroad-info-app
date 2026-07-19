import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { approveCurrentSourceSnapshot } from "../lib/source-review.ts";

const artifactPath = path.resolve("data/external-source-snapshots.scraped.json");
const args = process.argv.slice(2);

function usage(message) {
  if (message) {
    console.error(message);
  }

  console.error(
    "Usage: npm run approve:official-source -- --id <source-id> --confirm-official-review",
  );
  process.exitCode = 1;
}

function getFlagValue(flag) {
  const index = args.indexOf(flag);

  return index >= 0 ? args[index + 1] : undefined;
}

async function main() {
  const id = getFlagValue("--id");

  if (!id || !args.includes("--confirm-official-review")) {
    usage(
      "A source ID and explicit confirmation that a human independently reviewed the current official page are required.",
    );
    return;
  }

  const artifact = JSON.parse(await readFile(artifactPath, "utf8"));
  const sourceIndex = artifact.results.findIndex((source) => source.id === id);

  if (sourceIndex < 0) {
    usage(`No source snapshot exists for ${id}.`);
    return;
  }

  artifact.results[sourceIndex] = approveCurrentSourceSnapshot(
    artifact.results[sourceIndex],
    new Date().toISOString(),
  );

  await writeFile(artifactPath, `${JSON.stringify(artifact, null, 2)}\n`, "utf8");
  console.log(
    `Recorded human review for ${id}. Re-run the source refresh before merging to confirm the page still matches this approved hash.`,
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
