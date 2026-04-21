import type { MetadataRoute } from "next";
import { getUniversityProfiles } from "@/lib/university-data";
import { isConsultancyDirectoryEnabled } from "@/lib/feature-flags";
import {
  communityPosts,
  consultancyProfiles,
  destinationProfiles,
} from "@/lib/site-data";
import { studyTracks } from "@/lib/decision-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const consultancyDirectoryEnabled = isConsultancyDirectoryEnabled();

  const staticRoutes = [
    "",
    "/start",
    "/shortlist",
    "/subjects",
    "/destinations",
    "/universities",
    "/compare/countries",
    "/compare/universities",
    "/scholarships",
    "/cost-planner",
    "/community",
    "/advisor",
    "/sources-and-method",
    "/report",
    "/privacy",
    "/terms",
    "/content-policy",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));

  const destinationRoutes = destinationProfiles.map((destination) => ({
    url: `${baseUrl}/destinations/${destination.slug}`,
    lastModified: new Date(destination.lastVerifiedAt),
  }));

  const destinationUniversityRoutes = destinationProfiles.map((destination) => ({
    url: `${baseUrl}/destinations/${destination.slug}/universities`,
    lastModified: new Date(destination.lastVerifiedAt),
  }));

  const subjectRoutes = studyTracks.map((track) => ({
    url: `${baseUrl}/subjects/${track.slug}`,
    lastModified: new Date(),
  }));

  const universityRoutes = getUniversityProfiles().map((university) => ({
    url: `${baseUrl}/universities/${university.slug}`,
    lastModified: new Date(),
  }));

  const communityRoutes = communityPosts.map((post) => ({
    url: `${baseUrl}/community/${post.slug}`,
    lastModified: new Date(post.createdAt),
  }));

  const consultancyRoutes = consultancyProfiles.map((consultancy) => ({
    url: `${baseUrl}/consultancies/${consultancy.slug}`,
    lastModified: new Date(),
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
