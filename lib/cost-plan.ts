export type FirstYearCostInputs = {
  living: string;
  setup: string;
  tuition: string;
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
