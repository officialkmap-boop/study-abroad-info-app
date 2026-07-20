import { cookies, headers } from "next/headers";
import {
  isLocale,
  type Locale,
  LOCALE_COOKIE_NAME,
} from "@/lib/locale";

function detectLocaleFromAcceptLanguage(value: string | null) {
  if (!value) {
    return "en" satisfies Locale;
  }

  return /\bbn(?:-BD)?\b/i.test(value) ? "bn" : "en";
}

export async function getRequestLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get(LOCALE_COOKIE_NAME)?.value;

  if (isLocale(cookieLocale)) {
    return cookieLocale;
  }

  const headerStore = await headers();
  return detectLocaleFromAcceptLanguage(headerStore.get("accept-language"));
}
