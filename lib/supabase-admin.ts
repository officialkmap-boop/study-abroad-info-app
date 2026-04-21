import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  getSupabaseServiceRoleKey,
  getSupabaseUrl,
  hasSupabaseServerEnv,
} from "@/lib/supabase-config";

let cachedAdminClient: SupabaseClient | null = null;

export function getSupabaseAdminClient() {
  if (!hasSupabaseServerEnv()) {
    return null;
  }

  if (cachedAdminClient) {
    return cachedAdminClient;
  }

  cachedAdminClient = createClient(getSupabaseUrl(), getSupabaseServiceRoleKey(), {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  return cachedAdminClient;
}
