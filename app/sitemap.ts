import type { MetadataRoute } from "next";
import { getLaunchUniversityProfiles } from "@/lib/university-data";
import { isConsultancyDirectoryEnabled } from "@/lib/feature-flags";
import {
  getLaunchCommunityPosts,
  getLaunchDestinationProfiles,
  getPublicConsultancyProfiles,
} from "@/lib/site-data";
import { studyTracks } from "@/lib/decision-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const consultancyDirectoryEnabled = isConsultancyDirectoryEnabled();

  const staticRoutes = [
    "",
    "/start",
    "/reality-check",
    "/shortlist",
    "/subjects",
    "/destinations",
    "/universities",
    "/compare/countries",
    "/compare/universities",
    "/scholarships",
    "/cost-planner",
    "/community",
    "/sources-and-method",
    "/report",
    "/privacy",
    "/terms",
    "/content-policy",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
  }));

  const destinationRoutes = getLaunchDestinationProfiles().map((destination) => ({
    url: `${baseUrl}/destinations/${destination.slug}`,
  }));

  const destinationUniversityRoutes = getLaunchDestinationProfiles().map((destination) => ({
    url: `${baseUrl}/destinations/${destination.slug}/universities`,
  }));

  const subjectRoutes = studyTracks.map((track) => ({
    url: `${baseUrl}/subjects/${track.slug}`,
  }));

  const universityRoutes = getLaunchUniversityProfiles().map((university) => ({
    url: `${baseUrl}/universities/${university.slug}`,
  }));

  const communityRoutes = getLaunchCommunityPosts().map((post) => ({
    url: `${baseUrl}/community/${post.slug}`,
  }));

  const consultancyRoutes = getPublicConsultancyProfiles().map((consultancy) => ({
    url: `${baseUrl}/consultancies/${consultancy.slug}`,
  }));

  return [
    ...staticRoutes,
    ...subjectRoutes,
    ...destinationRoutes,
    ...destinationUniversityRoutes,
    ...universityRoutes,
    ...communityRoutes,
    ...(consultancyDirectoryEnabled ? consultancyRoutes : []),
  ];
}
