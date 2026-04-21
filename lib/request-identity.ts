import { createHash } from "node:crypto";

export function getRequestFingerprint(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for") ?? "local";
  const userAgent = request.headers.get("user-agent") ?? "unknown";
  const acceptLanguage = request.headers.get("accept-language") ?? "unknown";

  return createHash("sha256")
    .update(`${forwardedFor}|${userAgent.slice(0, 120)}|${acceptLanguage.slice(0, 80)}`)
    .digest("hex");
}

export function getDhakaDay() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
