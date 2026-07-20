import type { Metadata } from "next";
import { RealityCheck } from "@/components/reality-check";
import { getOfficialSourceCardsForDestination } from "@/lib/external-source-snapshots.server";
import { getRequestLocale } from "@/lib/locale.server";
import { getLaunchDestinationProfiles } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Study Abroad Reality Check",
  description:
    "Get a Bangladesh-first study abroad decision plan with verified-input BDT planning, scholarship dependency, risks, and official source links.",
};

export default async function RealityCheckPage() {
  const locale = await getRequestLocale();
  const destinations = getLaunchDestinationProfiles().map((destination) => {
    const sourceCards = getOfficialSourceCardsForDestination(destination.slug);

    return {
      ...destination,
      sourceCards,
      lastVerifiedAt: sourceCards[0]?.lastVerifiedAt ?? "Review pending",
    };
  });

  return (
    <section className="relative overflow-hidden">
      <div className="grid-fade" />
      <div className="page-shell py-8 md:py-14">
        <div className="mx-auto mb-8 max-w-3xl">
          <span className="section-label">
            {locale === "bn" ? "স্টাডি অ্যাব্রড রিয়েলিটি চেক" : "Study Abroad Reality Check"}
          </span>
          <h1 className="display-copy mt-5 text-[clamp(2.5rem,6vw,4.6rem)] font-semibold leading-[0.96]">
            {locale === "bn" ? "আবেদন করার আগে আপনার পথটি বাস্তব কি না দেখুন।" : "See whether your study-abroad path is real before you apply."}
          </h1>
          <p className="hero-subcopy mt-5">
            {locale === "bn" ? "আপনার বিষয়, বাজেট, স্কলারশিপের প্রয়োজন এবং প্রস্তুতির ভিত্তিতে একটি পরিবার-ভিত্তিক সিদ্ধান্ত পরিকল্পনা পান।" : "Use your subject, budget, scholarship dependency and readiness to build a decision plan your family can understand."}
          </p>
        </div>
        <RealityCheck destinations={destinations} locale={locale} />
      </div>
    </section>
  );
}
