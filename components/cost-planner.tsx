"use client";

import { useMemo, useState } from "react";
import {
  calculateFinancialExposure,
  getFundingDifference,
  readBdtAmount,
} from "@/lib/cost-plan";
import type { OfficialResearchRoute } from "@/lib/public-source-snapshot";
import type { DestinationProfile } from "@/lib/site-data";

type CostResearchRoute = Pick<
  OfficialResearchRoute,
  "label" | "reviewStatus" | "url"
>;

type CostPlannerDestination = Pick<DestinationProfile, "name" | "slug"> & {
  sourceCards: CostResearchRoute[];
  programmeSearchSources: CostResearchRoute[];
  preset: {
    currency: string;
    exchangeRateBdt: number;
    exchangeRateDate: string;
    proofFunds?: number;
    proofFundsLabel: string;
    visaFee?: number;
  };
};

type CostPlannerProps = {
  destinations: CostPlannerDestination[];
  initialDestinationSlug?: string;
  initialFamilyBudget?: number;
};

function formatBDT(value: number) {
  return `BDT ${value.toLocaleString("en-BD")}`;
}

export function CostPlanner({
  destinations,
  initialDestinationSlug,
  initialFamilyBudget,
}: CostPlannerProps) {
  const hasInitialDestination = destinations.some(
    (destination) => destination.slug === initialDestinationSlug,
  );
  const initialPreset = destinations.find((destination) => destination.slug === initialDestinationSlug)?.preset;
  const [destinationSlug, setDestinationSlug] = useState(
    hasInitialDestination ? initialDestinationSlug! : "",
  );
  const [currency, setCurrency] = useState(initialPreset?.currency ?? "BDT");
  const [exchangeRateBdt, setExchangeRateBdt] = useState(String(initialPreset?.exchangeRateBdt ?? 1));
  const [exchangeRateDate, setExchangeRateDate] = useState(initialPreset?.exchangeRateDate ?? "");
  const [applicationFees, setApplicationFees] = useState("");
  const [tuition, setTuition] = useState("");
  const [living, setLiving] = useState("");
  const [visaAndInsurance, setVisaAndInsurance] = useState(initialPreset?.visaFee ? String(initialPreset.visaFee) : "");
  const [travelAndSetup, setTravelAndSetup] = useState("");
  const [deposits, setDeposits] = useState("");
  const [proofFunds, setProofFunds] = useState(initialPreset?.proofFunds ? String(initialPreset.proofFunds) : "");
  const [familyBudget, setFamilyBudget] = useState(
    initialFamilyBudget ? String(initialFamilyBudget) : "",
  );

  const selectedDestination = destinations.find(
    (destination) => destination.slug === destinationSlug,
  );
  const exposure = useMemo(
    () => calculateFinancialExposure({
      applicationFees,
      deposits,
      exchangeRateBdt,
      living,
      proofFunds,
      travelAndSetup,
      tuition,
      visaAndInsurance,
    }),
    [applicationFees, deposits, exchangeRateBdt, living, proofFunds, travelAndSetup, tuition, visaAndInsurance],
  );
  const budget = readBdtAmount(familyBudget);
  const fundingDifference = getFundingDifference(exposure.totalCashExposureBdt, budget);
  const liquidityDifference = getFundingDifference(exposure.liquidityEvidenceBdt, budget);
  const hasInputs = exposure.totalCashExposureBdt > 0;
  const amountLabel = currency === "BDT" ? "BDT" : currency;

  return (
    <div className="space-y-6">
      <section className="reading-panel rounded-[2rem] p-6">
        <span className="section-label">Your verified-input plan</span>
        <h2 className="display-copy mt-4 text-3xl font-semibold">
          Build a first-year BDT total from the numbers you can verify today.
        </h2>
        <p className="mt-4 max-w-3xl leading-7 text-[var(--muted)]">
          Choosing a country loads its dated BDT rate, official visa-funds figure
          and any verified visa charge. Add the exact programme fee, city costs,
          deposits and refund terms. Expected work income and possible scholarships
          are never treated as guaranteed funding.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="block text-sm font-semibold text-[var(--muted)]">
            Destination
            <select
              name="destination"
              value={destinationSlug}
              onChange={(event) => {
                const nextSlug = event.target.value;
                const preset = destinations.find((destination) => destination.slug === nextSlug)?.preset;
                setDestinationSlug(nextSlug);
                if (preset) {
                  setCurrency(preset.currency);
                  setExchangeRateBdt(String(preset.exchangeRateBdt));
                  setExchangeRateDate(preset.exchangeRateDate);
                  setProofFunds(preset.proofFunds ? String(preset.proofFunds) : "");
                  setVisaAndInsurance(preset.visaFee ? String(preset.visaFee) : "");
                }
              }}
              className="soft-field mt-2"
            >
              <option value="">Choose a destination</option>
              {destinations.map((destination) => (
                <option key={destination.slug} value={destination.slug}>
                  {destination.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-semibold text-[var(--muted)]">
            Family funding available for year one (BDT)
            <input
              name="familyBudgetBdt"
              inputMode="numeric"
              min="0"
              onChange={(event) => setFamilyBudget(event.target.value)}
              placeholder="For example: 2500000"
              type="number"
              value={familyBudget}
              className="soft-field mt-2"
            />
          </label>
          <label className="block text-sm font-semibold text-[var(--muted)]">
            Currency used by your official quotes
            <select
              name="quoteCurrency"
              value={currency}
              onChange={(event) => {
                const nextCurrency = event.target.value;
                setCurrency(nextCurrency);
                setExchangeRateBdt(nextCurrency === "BDT" ? "1" : "");
              }}
              className="soft-field mt-2"
            >
              {['BDT', 'EUR', 'GBP', 'CAD', 'AUD', 'USD'].map((code) => <option key={code}>{code}</option>)}
            </select>
          </label>
          <label className="block text-sm font-semibold text-[var(--muted)]">
            BDT for 1 {currency}
            <input
              name="exchangeRateBdt"
              inputMode="decimal"
              min="0"
              step="0.0001"
              onChange={(event) => setExchangeRateBdt(event.target.value)}
              placeholder={currency === "BDT" ? "1" : "Enter a dated rate you verified"}
              type="number"
              value={exchangeRateBdt}
              className="soft-field mt-2"
              readOnly={currency === "BDT"}
            />
          </label>
          <label className="block text-sm font-semibold text-[var(--muted)] md:col-span-2">
            Exchange-rate date
            <input
              name="exchangeRateDate"
              onChange={(event) => setExchangeRateDate(event.target.value)}
              type="date"
              value={exchangeRateDate}
              className="soft-field mt-2"
            />
            <span className="mt-2 block text-xs font-normal leading-5">This identifies your conversion input; StudyJatra is not supplying the rate.</span>
          </label>
          <label className="block text-sm font-semibold text-[var(--muted)]">
            Current programme tuition and mandatory fees ({amountLabel})
            <input
              name="tuition"
              inputMode="numeric"
              min="0"
              onChange={(event) => setTuition(event.target.value)}
              placeholder="Enter a current official/programme quote"
              type="number"
              value={tuition}
              className="soft-field mt-2"
            />
          </label>
          <label className="block text-sm font-semibold text-[var(--muted)]">
            12-month housing and living plan ({amountLabel})
            <input
              name="living"
              inputMode="numeric"
              min="0"
              onChange={(event) => setLiving(event.target.value)}
              placeholder="Enter a city-level planning amount"
              type="number"
              value={living}
              className="soft-field mt-2"
            />
          </label>
          <label className="block text-sm font-semibold text-[var(--muted)]">
            Application and admission fees ({amountLabel})
            <input
              name="applicationFees"
              inputMode="numeric"
              min="0"
              onChange={(event) => setApplicationFees(event.target.value)}
              placeholder="Usually sunk once paid"
              type="number"
              value={applicationFees}
              className="soft-field mt-2"
            />
          </label>
          <label className="block text-sm font-semibold text-[var(--muted)]">
            Visa, biometrics and insurance ({amountLabel})
            <input name="visaAndInsurance" inputMode="numeric" min="0" onChange={(event) => setVisaAndInsurance(event.target.value)} placeholder="Only current verified amounts" type="number" value={visaAndInsurance} className="soft-field mt-2" />
          </label>
          <label className="block text-sm font-semibold text-[var(--muted)]">
            Travel and initial setup ({amountLabel})
            <input name="travelAndSetup" inputMode="numeric" min="0" onChange={(event) => setTravelAndSetup(event.target.value)} placeholder="Flights, arrival and setup" type="number" value={travelAndSetup} className="soft-field mt-2" />
          </label>
          <label className="block text-sm font-semibold text-[var(--muted)]">
            Deposits not included above ({amountLabel})
            <input name="deposits" inputMode="numeric" min="0" onChange={(event) => setDeposits(event.target.value)} placeholder="Check refund and credit terms" type="number" value={deposits} className="soft-field mt-2" />
          </label>
          <label className="block text-sm font-semibold text-[var(--muted)] md:col-span-2">
            Official proof-of-funds or liquidity figure ({amountLabel})
            <input name="proofFunds" inputMode="numeric" min="0" onChange={(event) => setProofFunds(event.target.value)} placeholder="Keep separate from expected study spending" type="number" value={proofFunds} className="soft-field mt-2" />
            {selectedDestination ? <span className="mt-2 block text-xs font-normal leading-5">Preset source: {selectedDestination.preset.proofFundsLabel}. Editable if your case differs.</span> : null}
          </label>
        </div>
      </section>

      <section className="signal-panel rounded-[2rem] p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
          First-year plan
        </p>
        <p className="display-copy mt-3 text-4xl font-semibold">{hasInputs ? formatBDT(exposure.totalCashExposureBdt) : "Add verified inputs"}</p>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--foreground)]">
          {hasInputs
            ? `This is arithmetic over your inputs${currency !== "BDT" ? ` using ${formatBDT(readBdtAmount(exchangeRateBdt))} per ${currency}${exchangeRateDate ? ` as dated ${exchangeRateDate}` : ""}` : ""}; it is not a StudyJatra cost or FX claim.`
            : "Start with a programme fee quote and a city-level living estimate; leave unknown values blank until you can verify them."}
        </p>
        {fundingDifference !== null ? (
          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
            {fundingDifference >= 0
              ? `${formatBDT(fundingDifference)} remains before a contingency buffer.`
              : `${formatBDT(Math.abs(fundingDifference))} is still unfunded before a contingency buffer.`}
          </p>
        ) : null}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="signal-metric rounded-[1.2rem] p-4"><p className="kicker-stat">Study spending</p><p className="mt-2 text-xl font-semibold">{formatBDT(exposure.studyCostBdt)}</p></div>
          <div className="signal-metric rounded-[1.2rem] p-4"><p className="kicker-stat">Deposit exposure</p><p className="mt-2 text-xl font-semibold">{formatBDT(exposure.depositExposureBdt)}</p></div>
          <div className="signal-metric rounded-[1.2rem] p-4"><p className="kicker-stat">Cash exposure</p><p className="mt-2 text-xl font-semibold">{formatBDT(exposure.totalCashExposureBdt)}</p></div>
          <div className="signal-metric rounded-[1.2rem] p-4"><p className="kicker-stat">Liquidity evidence</p><p className="mt-2 text-xl font-semibold">{formatBDT(exposure.liquidityEvidenceBdt)}</p></div>
        </div>
        {liquidityDifference !== null ? <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{liquidityDifference >= 0 ? `${formatBDT(liquidityDifference)} remains after the entered liquidity figure.` : `${formatBDT(Math.abs(liquidityDifference))} more liquidity would be needed against the entered figure.`}</p> : null}
        <p className="mt-4 text-xs leading-6 text-[var(--muted)]">Liquidity evidence is shown separately and is not automatically added to spending. Deposit refundability and whether it is credited toward tuition must be confirmed from the official terms.</p>
      </section>

      <section className="rounded-[2rem] border border-[var(--line)] bg-white p-6">
        <h2 className="display-copy text-2xl font-semibold">Official sources to open before entering a figure</h2>
        <p className="mt-3 leading-7 text-[var(--muted)]">
          These links passed an automated availability check. A research-only label
          means the page content still awaits human review and supports navigation,
          not a StudyJatra claim. Use your chosen university&apos;s current fee page and
          an attributable city-level cost source before entering a figure.
        </p>
        {selectedDestination?.sourceCards.length ? (
          <div className="mt-5 flex flex-wrap gap-3">
            {selectedDestination.sourceCards.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="cta-secondary cta-sm"
              >
                {source.label} · {source.reviewStatus === "human-reviewed"
                  ? "human reviewed"
                  : "research only"} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
            {selectedDestination
              ? "No successful, current official source route is available for this destination."
              : "Choose a destination to see its checked official research routes."}
          </p>
        )}
      </section>

      <section className="rounded-[2rem] border border-[var(--line)] bg-white p-6">
        <h2 className="display-copy text-2xl font-semibold">
          Official programme and fee search
        </h2>
        <p className="mt-3 leading-7 text-[var(--muted)]">
          Start with a currently checked national or admissions directory, then open
          the individual university&apos;s current programme page before entering tuition
          or mandatory fees.
        </p>
        {selectedDestination?.programmeSearchSources.length ? (
          <div className="mt-5 flex flex-wrap gap-3">
            {selectedDestination.programmeSearchSources.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="cta-secondary cta-sm"
              >
                {source.label} · {source.reviewStatus === "human-reviewed"
                  ? "human reviewed"
                  : "research only"} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
            {selectedDestination
              ? `No successful, current official programme-search route is available for ${selectedDestination.name}.`
              : "Choose a destination to see its official programme-search routes."}
          </p>
        )}
      </section>
    </div>
  );
}
