import { NextResponse } from "next/server";
import { getSafeInternalPath } from "@/lib/redirects";
import { getSupabaseServerClient } from "@/lib/supabase-server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const nextPath = getSafeInternalPath(url.searchParams.get("next"), "/shortlist");
  const supabase = await getSupabaseServerClient();

  if (!supabase || !code) {
    const authUrl = new URL("/auth", url.origin);
    authUrl.searchParams.set(
      "error",
      "The sign-in callback could not be completed.",
    );
    authUrl.searchParams.set("next", nextPath);
    return NextResponse.redirect(authUrl);
  }

  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    const authUrl = new URL("/auth", url.origin);
    authUrl.searchParams.set(
      "error",
      "The sign-in callback could not exchange the session.",
    );
    authUrl.searchParams.set("next", nextPath);
    return NextResponse.redirect(authUrl);
  }

  return NextResponse.redirect(new URL(nextPath, url.origin));
}
