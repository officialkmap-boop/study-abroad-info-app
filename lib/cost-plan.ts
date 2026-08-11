export type FirstYearCostInputs = {
  living: string;
  setup: string;
  tuition: string;
};

export type FinancialExposureInputs = {
  applicationFees: string;
  deposits: string;
  exchangeRateBdt: string;
  living: string;
  proofFunds: string;
  travelAndSetup: string;
  tuition: string;
  visaAndInsurance: string;
};

export type FinancialExposure = {
  depositExposureBdt: number;
  liquidityEvidenceBdt: number;
  studyCostBdt: number;
  totalCashExposureBdt: number;
};

export function readBdtAmount(value: string) {
  const amount = Number(value);

  return Number.isFinite(amount) && amount > 0 ? amount : 0;
}

export function calculateFirstYearBdt({
  living,
  setup,
  tuition,
}: FirstYearCostInputs) {
  return readBdtAmount(tuition) + readBdtAmount(living) + readBdtAmount(setup);
}

export function getFundingDifference(total: number, familyBudget: number) {
  if (total <= 0 || familyBudget <= 0) {
    return null;
  }

  return familyBudget - total;
}

export function convertToBdt(value: string, exchangeRateBdt: string) {
  const amount = readBdtAmount(value);
  const rate = readBdtAmount(exchangeRateBdt);

  return amount > 0 && rate > 0 ? amount * rate : 0;
}

export function calculateFinancialExposure({
  applicationFees,
  deposits,
  exchangeRateBdt,
  living,
  proofFunds,
  travelAndSetup,
  tuition,
  visaAndInsurance,
}: FinancialExposureInputs): FinancialExposure {
  const toBdt = (value: string) => convertToBdt(value, exchangeRateBdt);
  const studyCostBdt = [
    applicationFees,
    living,
    travelAndSetup,
    tuition,
    visaAndInsurance,
  ].reduce((total, value) => total + toBdt(value), 0);
  const depositExposureBdt = toBdt(deposits);

  return {
    depositExposureBdt,
    liquidityEvidenceBdt: toBdt(proofFunds),
    studyCostBdt,
    totalCashExposureBdt: studyCostBdt + depositExposureBdt,
  };
}
