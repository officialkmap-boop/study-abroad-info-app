export type DailyUsage = {
  count: number;
  day: string;
};

export type DailyRateLimitResult = {
  allowed: boolean;
  remaining: number;
};

export function consumeDailyLimit(
  usageByKey: Map<string, DailyUsage>,
  key: string,
  day: string,
  limit: number,
): DailyRateLimitResult {
  const existing = usageByKey.get(key);
  const count = existing?.day === day ? existing.count : 0;

  if (count >= limit) {
    return { allowed: false, remaining: 0 };
  }

  const nextCount = count + 1;
  usageByKey.set(key, { count: nextCount, day });

  return { allowed: true, remaining: Math.max(0, limit - nextCount) };
}
