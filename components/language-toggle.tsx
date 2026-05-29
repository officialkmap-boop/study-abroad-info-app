"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { type Locale } from "@/lib/locale";

type LanguageToggleProps = {
  locale: Locale;
};

const options: Array<{ value: Locale; label: string }> = [
  { value: "en", label: "EN" },
  { value: "bn", label: "বাং" },
];

export function LanguageToggle({ locale }: LanguageToggleProps) {
  const router = useRouter();
  const [selectedLocale, setSelectedLocale] = useState(locale);
  const [isPending, startTransition] = useTransition();

  const setLocale = (nextLocale: Locale) => {
    if (nextLocale === selectedLocale) {
      return;
    }

    setSelectedLocale(nextLocale);
    startTransition(() => {
      void fetch("/api/locale", {
        body: JSON.stringify({ locale: nextLocale }),
        headers: {
          "content-type": "application/json",
        },
        method: "POST",
      }).finally(() => {
        router.refresh();
      });
    });
  };

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-[var(--line-strong)] bg-[rgba(255,255,255,0.78)] p-1 shadow-[0_10px_22px_rgba(29,20,10,0.05)]"
      aria-label="Language toggle"
    >
      {options.map((option) => {
        const active = option.value === selectedLocale;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setLocale(option.value)}
            className={`rounded-full px-3 py-2 text-xs font-semibold tracking-[0.08em] transition ${
              active
                ? "bg-[var(--foreground)] text-white"
                : "text-[var(--muted)]"
            }`}
            aria-pressed={active}
            disabled={isPending}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
