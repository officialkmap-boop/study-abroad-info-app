"use client";

import { createBrowserClient, type CookieOptions } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  getSupabaseAnonKey,
  getSupabaseUrl,
  hasSupabaseBrowserEnv,
} from "@/lib/supabase-config";

let browserClient: SupabaseClient | null = null;

export function getSupabaseBrowserClient() {
  if (!hasSupabaseBrowserEnv()) {
    return null;
  }

  if (browserClient) {
    return browserClient;
  }

  browserClient = createBrowserClient(getSupabaseUrl(), getSupabaseAnonKey(), {
    cookies: {
      get(name: string) {
        if (typeof document === "undefined") {
          return undefined;
        }

        const match = document.cookie
          .split("; ")
          .find((cookie) => cookie.startsWith(`${name}=`));

        return match?.split("=")[1];
      },
      set(name: string, value: string, options: CookieOptions) {
        if (typeof document === "undefined") {
          return;
        }

        let cookie = `${name}=${value}; path=${options.path ?? "/"}`;

        if (options.maxAge) cookie += `; max-age=${options.maxAge}`;
        if (options.domain) cookie += `; domain=${options.domain}`;
        if (options.sameSite) cookie += `; samesite=${options.sameSite}`;
        if (options.secure) cookie += "; secure";

        document.cookie = cookie;
      },
      remove(name: string, options: CookieOptions) {
        if (typeof document === "undefined") {
          return;
        }

        document.cookie = `${name}=; path=${options.path ?? "/"}; max-age=0`;
      },
    },
  });

  return browserClient;
}
