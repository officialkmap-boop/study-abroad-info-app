import { HomeLanding } from "@/components/home-landing";
import { getRequestLocale } from "@/lib/locale.server";

export default async function Home() {
  const locale = await getRequestLocale();

  return <HomeLanding locale={locale} />;
}
