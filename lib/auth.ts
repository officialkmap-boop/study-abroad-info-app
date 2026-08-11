import "server-only";

import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { getDatabasePool, hasDatabaseEnv } from "@/lib/db";

const siteUrl =
  process.env.BETTER_AUTH_URL?.trim() ||
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "http://localhost:3000";
const secret = process.env.BETTER_AUTH_SECRET?.trim();
const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim();
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

export const authConfiguration = {
  database: hasDatabaseEnv(),
  google: Boolean(googleClientId && googleClientSecret),
  secret: Boolean(secret),
};

export function hasAuthConfiguration() {
  return (
    authConfiguration.database &&
    authConfiguration.google &&
    authConfiguration.secret
  );
}

const googleProvider =
  googleClientId && googleClientSecret
    ? {
        google: {
          clientId: googleClientId,
          clientSecret: googleClientSecret,
          scope: ["openid", "email", "profile"],
        },
      }
    : {};

export const auth = betterAuth({
  appName: "StudyJatra",
  baseURL: siteUrl,
  basePath: "/api/auth",
  database: getDatabasePool() ?? undefined,
  secret: secret || "studyjatra-local-development-secret-change-me",
  trustedOrigins: [siteUrl],
  socialProviders: googleProvider,
  emailAndPassword: { enabled: false },
  session: {
    expiresIn: 60 * 60 * 24 * 30,
    updateAge: 60 * 60 * 24,
  },
  advanced: {
    useSecureCookies: process.env.NODE_ENV === "production",
  },
  plugins: [nextCookies()],
});

export async function getAuthSession(requestHeaders?: Headers) {
  return auth.api.getSession({
    headers: requestHeaders ?? (await headers()),
  });
}

export type AuthSession = NonNullable<Awaited<ReturnType<typeof getAuthSession>>>;
