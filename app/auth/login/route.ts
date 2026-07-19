import { NextResponse } from "next/server";
import { getSafeInternalPath } from "@/lib/redirects";
import { getSupabaseServerClient } from "@/lib/supabase-server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const nextPath = getSafeInternalPath(url.searchParams.get("next"), "/shortlist");
  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    return NextResponse.redirect(
      new URL(`/auth?disabled=1&next=${encodeURIComponent(nextPath)}`, url.origin),
    );
  }

  const redirectTo = new URL("/auth/callback", url.origin);
  redirectTo.searchParams.set("next", nextPath);

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: redirectTo.toString(),
    },
  });

  if (error || !data.url) {
    const authUrl = new URL("/auth", url.origin);
    authUrl.searchParams.set(
      "error",
      "Google sign-in could not be started on this deployment.",
    );
    authUrl.searchParams.set("next", nextPath);
    return NextResponse.redirect(authUrl);
  }

  return NextResponse.redirect(data.url);
}
