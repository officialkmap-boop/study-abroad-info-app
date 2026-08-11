"use client";

import type { SupabaseClient, User } from "@supabase/supabase-js";
import {
  COUNTRY_SHORTLIST_LIMIT,
  type CountryShortlistEntry,
} from "@/lib/country-shortlist";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import {
  type UniversityShortlistEntry,
  UNIVERSITY_SHORTLIST_LIMIT,
} from "@/lib/university-shortlist";

type SyncUser = Pick<User, "id" | "email">;

type SyncResult<T> = {
  authenticated: boolean;
  entries: T[];
  synced: boolean;
  user: SyncUser | null;
};

type SyncMode = "merge" | "replace";
type ShortlistKind = "country" | "university";

function mergeEntries<T extends { slug: string; status: string }>(
  localEntries: T[],
  remoteEntries: T[],
  limit: number,
) {
  const merged = new Map<string, T>();

  remoteEntries.forEach((entry) => {
    merged.set(entry.slug, entry);
  });

  localEntries.forEach((entry) => {
    merged.set(entry.slug, entry);
  });

  return [...merged.values()].slice(0, limit);
}

async function syncWithHostever<T extends { slug: string; status: string }>(
  kind: ShortlistKind,
  localEntries: T[],
  mode: SyncMode,
  limit: number,
): Promise<SyncResult<T> | null> {
  try {
    const response = await fetch("/api/shortlists", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entries: localEntries.slice(0, limit), kind, mode }),
    });

    if (response.status === 401) {
      return {
        authenticated: false,
        entries: localEntries,
        synced: false,
        user: null,
      };
    }

    if (!response.ok) {
      return null;
    }

    const payload = (await response.json()) as {
      authenticated?: boolean;
      entries?: T[];
      synced?: boolean;
      user?: SyncUser | null;
    };

    return {
      authenticated: Boolean(payload.authenticated),
      entries: Array.isArray(payload.entries) ? payload.entries : localEntries,
      synced: Boolean(payload.synced),
      user: payload.user ?? null,
    };
  } catch {
    return null;
  }
}

async function getSignedInUser() {
  const supabase = getSupabaseBrowserClient();

  if (!supabase) {
    return { supabase: null, user: null };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return { supabase, user };
}

async function persistEntries<T extends { slug: string; status: string }>(
  supabase: SupabaseClient,
  functionName:
    | "replace_user_country_shortlist"
    | "replace_user_university_shortlist",
  entries: T[],
) {
  const { error } = await supabase.rpc(functionName, { p_entries: entries });

  return !error;
}

async function syncWithSupabase<T extends { slug: string; status: string }>(
  localEntries: T[],
  mode: SyncMode,
  limit: number,
  tableName: "saved_country_shortlists" | "saved_university_shortlists",
  functionName:
    | "replace_user_country_shortlist"
    | "replace_user_university_shortlist",
): Promise<SyncResult<T>> {
  const { supabase, user } = await getSignedInUser();

  if (!supabase || !user) {
    return {
      authenticated: false,
      entries: localEntries,
      synced: false,
      user: null,
    };
  }

  let entries = localEntries.slice(0, limit);

  if (mode === "merge") {
    const { data, error } = await supabase
      .from(tableName)
      .select("slug,status")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false })
      .limit(limit);

    if (error) {
      return {
        authenticated: true,
        entries: localEntries,
        synced: false,
        user,
      };
    }

    entries = mergeEntries(
      localEntries,
      (data ?? []) as T[],
      limit,
    );
  }

  const synced = await persistEntries(supabase, functionName, entries);

  return {
    authenticated: true,
    entries,
    synced,
    user,
  };
}

export async function syncCountryShortlist(
  localEntries: CountryShortlistEntry[],
  mode: SyncMode = "merge",
): Promise<SyncResult<CountryShortlistEntry>> {
  const hostever = await syncWithHostever(
    "country",
    localEntries,
    mode,
    COUNTRY_SHORTLIST_LIMIT,
  );

  if (hostever) {
    return hostever;
  }

  return syncWithSupabase(
    localEntries,
    mode,
    COUNTRY_SHORTLIST_LIMIT,
    "saved_country_shortlists",
    "replace_user_country_shortlist",
  );
}

export async function syncUniversityShortlist(
  localEntries: UniversityShortlistEntry[],
  mode: SyncMode = "merge",
): Promise<SyncResult<UniversityShortlistEntry>> {
  const hostever = await syncWithHostever(
    "university",
    localEntries,
    mode,
    UNIVERSITY_SHORTLIST_LIMIT,
  );

  if (hostever) {
    return hostever;
  }

  return syncWithSupabase(
    localEntries,
    mode,
    UNIVERSITY_SHORTLIST_LIMIT,
    "saved_university_shortlists",
    "replace_user_university_shortlist",
  );
}
