import {
  consultancyClaims,
  getLaunchMetrics,
  launchChecklist,
  requiredEnvKeys,
  getCatalogStats,
} from "@/lib/launch-ops";
import {
  getExternalSourceSnapshots,
  getExternalSourceScrapeArtifact,
  getSourceCoverage,
  getSourceReviewQueue,
} from "@/lib/external-source-snapshots.server";
import { isAdminEmail } from "@/lib/auth-admin";
import { getAuthSession, hasAuthConfiguration } from "@/lib/auth";
import { isInternalOpsEnabled } from "@/lib/feature-flags";
import { hasHosteverPersistence, listModerationQueue } from "@/lib/hostever-repository";
import { getSupabaseAdminClient } from "@/lib/supabase-admin";
import { hasSupabaseBrowserEnv } from "@/lib/supabase-config";
import { getSupabaseServerClient } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

async function getModerationQueue() {
  if (hasHosteverPersistence()) {
    try {
      const reports = await listModerationQueue();
      return { available: Boolean(reports), reports: reports ?? [] };
    } catch {
      return { available: false, reports: [] };
    }
  }

  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return { available: false, reports: [] };
  }

  const { data, error } = await supabase
    .from("reports")
    .select("id,reason,status,created_at,reviewed_at,reviewed_by")
    .order("created_at", { ascending: false })
    .limit(100);

  return {
    available: !error,
    reports: error ? [] : (data ?? []),
  };
}

export async function GET() {
  if (hasAuthConfiguration()) {
    const session = await getAuthSession();
    if (!session?.user || !isAdminEmail(session.user.email)) {
      return Response.json({ message: "Not found." }, { status: 404 });
    }
  } else if (hasSupabaseBrowserEnv()) {
    const supabase = await getSupabaseServerClient();
    const {
      data: { user },
    } = (await supabase?.auth.getUser()) ?? { data: { user: null } };

    if (!user || !isAdminEmail(user.email)) {
      return Response.json({ message: "Not found." }, { status: 404 });
    }
  } else if (!isInternalOpsEnabled()) {
    return Response.json({ message: "Not found." }, { status: 404 });
  }

  const moderation = await getModerationQueue();

  return Response.json({
    catalogStats: getCatalogStats(),
    launchMetrics: getLaunchMetrics(),
    launchChecklist,
    requiredEnvKeys,
    sourceCoverage: getSourceCoverage(),
    sourceReviewQueue: getSourceReviewQueue(),
    externalSourceSnapshots: getExternalSourceSnapshots(),
    externalSourceScrapeArtifact: getExternalSourceScrapeArtifact(),
    moderationQueue: moderation.reports,
    moderationStorageAvailable: moderation.available,
    consultancyClaims,
  });
}
