export type Locale = "en" | "bn";

export const LOCALE_COOKIE_NAME = "studyjatra-locale";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "bn";
}

export function formatBDT(value: number | null, locale: Locale) {
  if (value === null) {
    return locale === "bn" ? "খরচের যাচাই দরকার" : "cost review required";
  }

  return new Intl.NumberFormat(locale === "bn" ? "bn-BD" : "en-BD").format(
    value,
  );
}

export function localeHref(
  pathname: string,
  query?: Record<string, string | number | undefined>,
) {
  const params = new URLSearchParams();

  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === "") {
      return;
    }

    params.set(key, String(value));
  });

  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}
