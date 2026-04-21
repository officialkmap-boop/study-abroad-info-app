import {
  consultancyClaims,
  launchChecklist,
  launchMetrics,
  moderationQueue,
  requiredEnvKeys,
  sourceQueue,
  getCatalogStats,
} from "@/lib/launch-ops";
import {
  getExternalSourceSnapshots,
  getExternalSourceScrapeArtifact,
} from "@/lib/external-source-snapshots.server";
import { isAdminEmail } from "@/lib/auth-admin";
import { isInternalOpsEnabled } from "@/lib/feature-flags";
import { hasSupabaseBrowserEnv } from "@/lib/supabase-config";
import { getSupabaseServerClient } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export async function GET() {
  if (hasSupabaseBrowserEnv()) {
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

  return Response.json({
    catalogStats: getCatalogStats(),
    launchMetrics,
    launchChecklist,
    requiredEnvKeys,
    sourceQueue,
    externalSourceSnapshots: getExternalSourceSnapshots(),
    externalSourceScrapeArtifact: getExternalSourceScrapeArtifact(),
    moderationQueue,
    consultancyClaims,
  });
}
