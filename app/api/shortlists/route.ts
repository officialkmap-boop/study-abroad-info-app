import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import { hasHosteverPersistence, readShortlist, replaceShortlist } from "@/lib/hostever-repository";
import { COUNTRY_SHORTLIST_LIMIT } from "@/lib/country-shortlist";
import { UNIVERSITY_SHORTLIST_LIMIT } from "@/lib/university-shortlist";
import { readBoundedJsonBody, readBoundedText } from "@/lib/user-input";

export const runtime = "nodejs";

const REQUEST_MAX_BYTES = 12_000;

type ShortlistPayload = {
  entries?: unknown;
  kind?: string;
  mode?: string;
};

function normalizeEntries(value: unknown, limit: number) {
  if (!Array.isArray(value)) {
    return null;
  }

  const entries = value
    .slice(0, limit)
    .map((entry) => {
      if (!entry || typeof entry !== "object") {
        return null;
      }

      const record = entry as Record<string, unknown>;
      const slug = readBoundedText(record.slug, 120);
      const status = readBoundedText(record.status, 40);

      return slug && status ? { slug, status } : null;
    })
    .filter((entry): entry is { slug: string; status: string } => Boolean(entry));

  return entries;
}

function mergeEntries(
  localEntries: Array<{ slug: string; status: string }>,
  remoteEntries: Array<{ slug: string; status: string }>,
  limit: number,
) {
  const merged = new Map<string, { slug: string; status: string }>();
  remoteEntries.forEach((entry) => merged.set(entry.slug, entry));
  localEntries.forEach((entry) => merged.set(entry.slug, entry));
  return [...merged.values()].slice(0, limit);
}

export async function POST(request: Request) {
  if (!hasHosteverPersistence()) {
    return NextResponse.json(
      { message: "Hostever persistence is not configured." },
      { status: 503 },
    );
  }

  const session = await getAuthSession(request.headers);

  if (!session?.user) {
    return NextResponse.json({ message: "Sign in to sync your shortlist." }, { status: 401 });
  }

  const body = await readBoundedJsonBody(request, REQUEST_MAX_BYTES);

  if (!body.ok) {
    return NextResponse.json({ message: "Send a valid shortlist request." }, { status: 400 });
  }

  const payload = body.value as ShortlistPayload | null;
  const kind = payload?.kind === "university" ? "university" : payload?.kind === "country" ? "country" : null;
  const limit = kind === "university" ? UNIVERSITY_SHORTLIST_LIMIT : COUNTRY_SHORTLIST_LIMIT;
  const mode = payload?.mode === "replace" ? "replace" : "merge";
  const entries = normalizeEntries(payload?.entries, limit);

  if (!kind || !entries) {
    return NextResponse.json({ message: "Choose a valid shortlist type and entries." }, { status: 400 });
  }

  try {
    const remoteEntries = mode === "merge" ? await readShortlist(session.user.id, kind, limit) : [];
    const nextEntries = mode === "merge" && remoteEntries
      ? mergeEntries(entries, remoteEntries, limit)
      : entries;
    const persistedEntries = await replaceShortlist(session.user.id, kind, nextEntries);

    return NextResponse.json({
      authenticated: true,
      entries: persistedEntries,
      synced: true,
      user: { id: session.user.id, email: session.user.email },
    });
  } catch {
    return NextResponse.json(
      { message: "The shortlist could not be synced right now." },
      { status: 503 },
    );
  }
}
