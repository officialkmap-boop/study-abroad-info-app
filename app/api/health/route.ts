import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextResponse } from "next/server";
import { getDatabasePool, hasDatabaseEnv } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ReleaseManifest = {
  commit?: string;
  sha?: string;
};

async function getRunningRelease() {
  if (process.env.RELEASE_SHA?.trim()) {
    return process.env.RELEASE_SHA.trim();
  }

  try {
    const manifest = JSON.parse(
      await readFile(join(process.cwd(), "RELEASE.json"), "utf8"),
    ) as ReleaseManifest;
    return manifest.commit?.trim() || manifest.sha?.trim() || "unknown";
  } catch {
    return process.env.NODE_ENV === "production" ? "unknown" : "development";
  }
}

export async function GET(request: Request) {
  const expectedRelease = new URL(request.url).searchParams.get("release")?.trim();
  const release = await getRunningRelease();
  const releaseMatches = !expectedRelease || expectedRelease === release;
  const pool = getDatabasePool();
  let database: "ok" | "not-configured" | "error" = hasDatabaseEnv()
    ? "error"
    : "not-configured";

  if (pool) {
    try {
      await pool.query("select 1");
      database = "ok";
    } catch {
      database = "error";
    }
  }

  const productionDatabaseReady = process.env.NODE_ENV !== "production" || database === "ok";
  const healthy = releaseMatches && productionDatabaseReady;

  return NextResponse.json(
    {
      app: "studyjatra",
      database,
      release,
      status: healthy ? "ok" : "unhealthy",
    },
    { status: healthy ? 200 : releaseMatches ? 503 : 409 },
  );
}
