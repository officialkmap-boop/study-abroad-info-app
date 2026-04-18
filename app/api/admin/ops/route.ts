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

export const dynamic = "force-dynamic";

export async function GET() {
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
