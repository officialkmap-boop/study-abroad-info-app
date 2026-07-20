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

type SyncResult<T> = {
  authenticated: boolean;
  entries: T[];
  synced: boolean;
  user: User | null;
};

type SyncMode = "merge" | "replace";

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

export async function syncCountryShortlist(
  localEntries: CountryShortlistEntry[],
  mode: SyncMode = "merge",
): Promise<SyncResult<CountryShortlistEntry>> {
  const { supabase, user } = await getSignedInUser();

  if (!supabase || !user) {
    return {
      authenticated: false,
      entries: localEntries,
      synced: false,
      user: null,
    };
  }

  let entries = localEntries.slice(0, COUNTRY_SHORTLIST_LIMIT);

  if (mode === "merge") {
    const { data, error } = await supabase
      .from("saved_country_shortlists")
      .select("slug,status")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false })
      .limit(COUNTRY_SHORTLIST_LIMIT);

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
      ((data ?? []) as CountryShortlistEntry[]).slice(0, COUNTRY_SHORTLIST_LIMIT),
      COUNTRY_SHORTLIST_LIMIT,
    );
  }

  const synced = await persistEntries(
    supabase,
    "replace_user_country_shortlist",
    entries,
  );

  return {
    authenticated: true,
    entries,
    synced,
    user,
  };
}

export async function syncUniversityShortlist(
  localEntries: UniversityShortlistEntry[],
  mode: SyncMode = "merge",
): Promise<SyncResult<UniversityShortlistEntry>> {
  const { supabase, user } = await getSignedInUser();

  if (!supabase || !user) {
    return {
      authenticated: false,
      entries: localEntries,
      synced: false,
      user: null,
    };
  }

  let entries = localEntries.slice(0, UNIVERSITY_SHORTLIST_LIMIT);

  if (mode === "merge") {
    const { data, error } = await supabase
      .from("saved_university_shortlists")
      .select("slug,status")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false })
      .limit(UNIVERSITY_SHORTLIST_LIMIT);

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
      ((data ?? []) as UniversityShortlistEntry[]).slice(
        0,
        UNIVERSITY_SHORTLIST_LIMIT,
      ),
      UNIVERSITY_SHORTLIST_LIMIT,
    );
  }

  const synced = await persistEntries(
    supabase,
    "replace_user_university_shortlist",
    entries.map(({ slug, status }) => ({ slug, status })),
  );

  return {
    authenticated: true,
    entries,
    synced,
    user,
  };
}
