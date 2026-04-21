import { HomeLanding } from "@/components/home-landing";
import {
  communityPosts,
  destinationProfiles,
  scholarshipListings,
} from "@/lib/site-data";

export default function Home() {
  return (
    <HomeLanding
      communityPosts={communityPosts}
      destinations={destinationProfiles}
      scholarships={scholarshipListings}
    />
  );
}
