import { NextResponse } from "next/server";
import { auth, hasAuthConfiguration } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase-server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  if (hasAuthConfiguration()) {
    await auth.api.signOut({ headers: request.headers });
    return NextResponse.redirect(new URL("/", url.origin));
  }

  const supabase = await getSupabaseServerClient();

  if (supabase) {
    await supabase.auth.signOut();
  }

  return NextResponse.redirect(new URL("/", url.origin));
}
