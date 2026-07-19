import { NextResponse } from "next/server";
import {
  isLocale,
  LOCALE_COOKIE_NAME,
  type Locale,
} from "@/lib/locale";
import { readBoundedJsonBody } from "@/lib/user-input";

type LocalePayload = {
  locale?: Locale;
};

const REQUEST_MAX_BYTES = 512;

export async function POST(request: Request) {
  const body = await readBoundedJsonBody(request, REQUEST_MAX_BYTES);

  if (!body.ok) {
    return NextResponse.json(
      {
        error:
          body.reason === "too-large"
            ? "Locale request is too large."
            : body.reason === "unsupported-media-type"
              ? "Send the locale request as application/json."
            : "Send a valid JSON request body.",
      },
      {
        status:
          body.reason === "too-large"
            ? 413
            : body.reason === "unsupported-media-type"
              ? 415
              : 400,
      },
    );
  }

  const payload = body.value as LocalePayload | null;

  if (!isLocale(payload?.locale)) {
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
