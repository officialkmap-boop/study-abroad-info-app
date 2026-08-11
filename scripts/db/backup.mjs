import { mkdir } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { join, resolve } from "node:path";

const execFileAsync = promisify(execFile);
const databaseUrl = process.env.DATABASE_URL?.trim();
const outputFlagIndex = process.argv.indexOf("--output");
const outputFlag = outputFlagIndex >= 0 ? process.argv[outputFlagIndex + 1] : undefined;
const backupRoot = resolve(outputFlag?.trim() || process.env.BACKUP_DIR?.trim() || "backups");
const release = (process.env.RELEASE_SHA?.trim() || "manual").replace(/[^a-zA-Z0-9._-]/g, "-");
const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
const backupPath = join(backupRoot, `studyjatra-${release}-${timestamp}.dump`);

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to create a database backup.");
}

await mkdir(backupRoot, { recursive: true });
await execFileAsync("pg_dump", [
  "--format=custom",
  "--no-owner",
  "--no-privileges",
  "--file",
  backupPath,
  databaseUrl,
]);

console.log(`Created database backup ${backupPath}`);
