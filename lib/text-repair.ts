function decodeLatin1Utf8(input: string) {
  try {
    return new TextDecoder().decode(
      Uint8Array.from(Array.from(input), (char) => char.charCodeAt(0) & 0xff),
    );
  } catch {
    return input;
  }
}

export function repairMojibakeString(input: string) {
  if (!/[ÃÂà]/.test(input)) {
    return input;
  }

  return decodeLatin1Utf8(input);
}

export function repairMojibake<T>(value: T): T {
  if (typeof value === "string") {
    return repairMojibakeString(value) as T;
  }

  if (Array.isArray(value)) {
    return value.map((item) => repairMojibake(item)) as T;
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, repairMojibake(entry)]),
    ) as T;
  }

  return value;
}
