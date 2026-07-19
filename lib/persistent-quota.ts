export type PersistentQuotaResult = {
  allowed: boolean;
  usageCount: number;
};

export function readPersistentQuotaResult(
  value: unknown,
): PersistentQuotaResult | null {
  const candidate = Array.isArray(value) ? value[0] : value;

  if (
    !candidate ||
    typeof candidate !== "object" ||
    typeof (candidate as { allowed?: unknown }).allowed !== "boolean" ||
    typeof (candidate as { usage_count?: unknown }).usage_count !== "number"
  ) {
    return null;
  }

  const usageCount = (candidate as { usage_count: number }).usage_count;

  if (!Number.isInteger(usageCount) || usageCount < 0) {
    return null;
  }

  return {
    allowed: (candidate as { allowed: boolean }).allowed,
    usageCount,
  };
}
