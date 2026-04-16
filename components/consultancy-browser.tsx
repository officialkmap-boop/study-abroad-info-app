"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import type { ConsultancyProfile } from "@/lib/site-data";

gsap.registerPlugin(useGSAP);

type ConsultancyBrowserProps = {
  consultancies: ConsultancyProfile[];
};

export function ConsultancyBrowser({
  consultancies,
}: ConsultancyBrowserProps) {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const [query, setQuery] = useState("");
  const [destination, setDestination] = useState("All destinations");
  const [status, setStatus] = useState("All verification states");

  const destinations = useMemo(
    () => [
      "All destinations",
      ...new Set(consultancies.flatMap((consultancy) => consultancy.countriesServed)),
    ],
    [consultancies],
  );

  const statuses = useMemo(
    () => [
      "All verification states",
      ...new Set(consultancies.map((consultancy) => consultancy.verificationStatus)),
    ],
    [consultancies],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return consultancies.filter((consultancy) => {
      const matchesQuery =
        !q ||
        consultancy.name.toLowerCase().includes(q) ||
        consultancy.city.toLowerCase().includes(q) ||
        consultancy.services.some((service) => service.toLowerCase().includes(q));
      const matchesDestination =
        destination === "All destinations" ||
        consultancy.countriesServed.includes(destination);
      const matchesStatus =
        status === "All verification states" ||
        consultancy.verificationStatus === status;

      return matchesQuery && matchesDestination && matchesStatus;
    });
  }, [consultancies, destination, query, status]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-consultancy-card]", {
          y: 20,
          autoAlpha: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "opacity,visibility,transform",
        });
      });
    },
    {
      scope: scopeRef,
      dependencies: [query, destination, status],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={scopeRef} className="space-y-6">
      <section className="reading-panel rounded-[2rem] p-5 md:p-6">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.85fr_0.95fr]">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Search consultancies
            </span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, city, or service"
              className="soft-field"
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Destination served
            </span>
            <select
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              className="soft-field"
            >
              {destinations.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Verification
            </span>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="soft-field"
            >
              {statuses.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="chip">{filtered.length} profile matches</span>
          <span className="chip">Verification and claim state stay visible</span>
          <span className="chip">No blind star ratings at launch</span>
        </div>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((consultancy) => (
          <Link
            key={consultancy.slug}
            href={`/consultancies/${consultancy.slug}`}
            data-consultancy-card
            className="reading-panel panel-link rounded-[2rem] p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="display-copy text-3xl font-semibold">
                {consultancy.name}
              </h2>
              <span className="chip">{consultancy.verificationStatus}</span>
            </div>

            <p className="mt-3 text-sm text-[var(--muted)]">
              {consultancy.city} - {consultancy.feeRange}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {consultancy.countriesServed.map((country) => (
                <span key={country} className="chip">
                  {country}
                </span>
              ))}
            </div>

            <div className="mt-5 rounded-[1.4rem] border border-[var(--line)] bg-white p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                Services
              </p>
              <p className="mt-2 text-sm leading-7 text-[var(--foreground)]">
                {consultancy.services.join(", ")}
              </p>
            </div>
          </Link>
        ))}

        {filtered.length === 0 ? (
          <div className="reading-panel rounded-[2rem] p-6 text-[var(--muted)]">
            No consultancy profiles match the current filters.
          </div>
        ) : null}
      </div>
    </div>
  );
}
