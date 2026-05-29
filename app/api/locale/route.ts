import { NextResponse } from "next/server";
import {
  isLocale,
  LOCALE_COOKIE_NAME,
  type Locale,
} from "@/lib/locale";

type LocalePayload = {
  locale?: Locale;
};

export async function POST(request: Request) {
  const payload = (await request.json()) as LocalePayload;

  if (!isLocale(payload.locale)) {
    return NextResponse.json(
      { error: "Invalid locale" },
      { status: 400 },
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(LOCALE_COOKIE_NAME, payload.locale, {
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
    sameSite: "lax",
  });

  return response;
}
