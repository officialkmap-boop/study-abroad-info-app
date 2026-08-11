"use client";

import { createAuthClient } from "better-auth/react";
import { useState } from "react";

const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
});

export function AuthGoogleButton({ callbackURL }: { callbackURL: string }) {
  const [isPending, setIsPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function signIn() {
    setIsPending(true);
    setMessage(null);

    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL,
    });

    if (error) {
      setMessage("Google sign-in could not be started. Please try again.");
      setIsPending(false);
    }
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        className="cta-primary"
        disabled={isPending}
        onClick={signIn}
      >
        {isPending ? "Opening Google…" : "Continue with Google"}
      </button>
      {message ? (
        <p aria-live="polite" className="text-sm leading-7 text-[var(--danger)]">
          {message}
        </p>
      ) : null}
    </div>
  );
}
