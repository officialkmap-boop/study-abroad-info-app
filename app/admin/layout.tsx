import { notFound, redirect } from "next/navigation";
import { isAdminEmail } from "@/lib/auth-admin";
import { isInternalOpsEnabled } from "@/lib/feature-flags";
import { hasSupabaseBrowserEnv } from "@/lib/supabase-config";
import { getSupabaseServerClient } from "@/lib/supabase-server";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  if (hasSupabaseBrowserEnv()) {
    const supabase = await getSupabaseServerClient();
    const {
      data: { user },
    } = (await supabase?.auth.getUser()) ?? { data: { user: null } };

    if (!user) {
      redirect("/auth?next=/admin");
    }

    if (!isAdminEmail(user.email)) {
      notFound();
    }
  } else if (!isInternalOpsEnabled()) {
    notFound();
  }

  return children;
}
