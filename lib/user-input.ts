export function readBoundedText(value: unknown, maxLength: number) {
  if (typeof value !== "string") {
    return null;
  }

  const normalized = value.trim();

  if (!normalized || normalized.length > maxLength) {
    return null;
  }

  return normalized;
}

export type BoundedJsonBody =
  | { ok: true; value: unknown }
  | {
      ok: false;
      reason: "invalid-json" | "too-large" | "unsupported-media-type";
    };

export async function readBoundedJsonBody(
  request: Request,
  maxBytes: number,
): Promise<BoundedJsonBody> {
  const contentType = request.headers
    .get("content-type")
    ?.split(";", 1)[0]
    .trim()
    .toLowerCase();

  if (contentType !== "application/json") {
    return { ok: false, reason: "unsupported-media-type" };
  }

  const declaredLength = Number(request.headers.get("content-length"));

  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    return { ok: false, reason: "too-large" };
  }

  const body = await request.text();

  if (new TextEncoder().encode(body).byteLength > maxBytes) {
    return { ok: false, reason: "too-large" };
  }

  try {
    return { ok: true, value: JSON.parse(body) };
  } catch {
    return { ok: false, reason: "invalid-json" };
  }
}
