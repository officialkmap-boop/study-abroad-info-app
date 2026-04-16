import { HomeLanding } from "@/components/home-landing";
import {
  consultancyProfiles,
  communityPosts,
  destinationProfiles,
  scholarshipListings,
} from "@/lib/site-data";

export default function Home() {
  return (
    <HomeLanding
      consultancyProfiles={consultancyProfiles}
      communityPosts={communityPosts}
      destinations={destinationProfiles}
      scholarships={scholarshipListings}
    />
  );
}
