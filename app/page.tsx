import { HomeLanding } from "@/components/home-landing";
import { getRequestLocale } from "@/lib/locale.server";
import { destinationProfiles } from "@/lib/site-data";

export default async function Home() {
  const locale = await getRequestLocale();

  return (
    <HomeLanding destinations={destinationProfiles} locale={locale} />
  );
}
