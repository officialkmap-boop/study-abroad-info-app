import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { join, resolve } from "node:path";

const root = resolve(process.cwd());
const sha = (process.env.RELEASE_SHA?.trim() || execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim());

if (!/^[0-9a-f]{40}$/i.test(sha)) {
  throw new Error(`RELEASE_SHA must be a full 40-character commit SHA; received ${sha}`);
}

const standalone = resolve(root, ".next", "standalone");
const artifacts = resolve(root, "artifacts");
const stagingRoot = resolve(root, ".release-staging");
const staging = resolve(stagingRoot, "studyjatra");
const archive = resolve(artifacts, `studyjatra-${sha.slice(0, 12)}.tar.gz`);

await readFile(join(standalone, "server.js"));
await rm(stagingRoot, { recursive: true, force: true });
await mkdir(staging, { recursive: true });
await mkdir(artifacts, { recursive: true });
await rm(archive, { force: true });

await cp(standalone, staging, { recursive: true, dereference: true });
await cp(resolve(root, ".next", "static"), resolve(staging, ".next", "static"), { recursive: true });
await cp(resolve(root, "public"), resolve(staging, "public"), { recursive: true });
await cp(resolve(root, "db"), resolve(staging, "db"), { recursive: true });
await mkdir(resolve(staging, "scripts", "db"), { recursive: true });
await cp(resolve(root, "scripts", "db", "migrate.mjs"), resolve(staging, "scripts", "db", "migrate.mjs"));
await cp(resolve(root, "scripts", "db", "backup.mjs"), resolve(staging, "scripts", "db", "backup.mjs"));
await cp(resolve(root, "package.json"), resolve(staging, "package.json"));

await writeFile(
  resolve(staging, "RELEASE.json"),
  `${JSON.stringify({ app: "studyjatra", commit: sha, createdAt: new Date().toISOString() }, null, 2)}\n`,
  "utf8",
);

execFileSync("tar", ["-czf", archive, "-C", stagingRoot, "studyjatra"], { stdio: "inherit" });
await rm(stagingRoot, { recursive: true, force: true });
console.log(`Built ${archive}`);
