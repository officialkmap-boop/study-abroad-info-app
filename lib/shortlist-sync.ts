"use client";

import type { User } from "@supabase/supabase-js";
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

async function replaceEntries<T extends { slug: string; status: string }>(
  table: "saved_country_shortlists" | "saved_university_shortlists",
  userId: string,
  entries: T[],
) {
  const supabase = getSupabaseBrowserClient();

  if (!supabase) {
    return false;
  }

  const { error: deleteError } = await supabase
    .from(table)
    .delete()
    .eq("user_id", userId);

  if (deleteError) {
    return false;
  }

  if (!entries.length) {
    return true;
  }

  const { error: insertError } = await supabase.from(table).insert(
    entries.map((entry) => ({
      user_id: userId,
      slug: entry.slug,
      status: entry.status,
      updated_at: new Date().toISOString(),
    })),
  );

  return !insertError;
}

export async function syncCountryShortlist(
  localEntries: CountryShortlistEntry[],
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

  const { data } = await supabase
    .from("saved_country_shortlists")
    .select("slug,status")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false })
    .limit(COUNTRY_SHORTLIST_LIMIT);

  const mergedEntries = mergeEntries(
    localEntries,
    ((data ?? []) as CountryShortlistEntry[]).slice(0, COUNTRY_SHORTLIST_LIMIT),
    COUNTRY_SHORTLIST_LIMIT,
  );

  const synced = await replaceEntries(
    "saved_country_shortlists",
    user.id,
    mergedEntries,
  );

  return {
    authenticated: true,
    entries: mergedEntries,
    synced,
    user,
  };
}

export async function syncUniversityShortlist(
  localEntries: UniversityShortlistEntry[],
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

  const { data } = await supabase
    .from("saved_university_shortlists")
    .select("slug,status")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false })
    .limit(UNIVERSITY_SHORTLIST_LIMIT);

  const mergedEntries = mergeEntries(
    localEntries,
    ((data ?? []) as UniversityShortlistEntry[]).slice(
      0,
      UNIVERSITY_SHORTLIST_LIMIT,
    ),
    UNIVERSITY_SHORTLIST_LIMIT,
  );

  const synced = await replaceEntries(
    "saved_university_shortlists",
    user.id,
    mergedEntries,
  );

  return {
    authenticated: true,
    entries: mergedEntries,
    synced,
    user,
  };
}
