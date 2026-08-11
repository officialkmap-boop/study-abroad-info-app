export type PreparationStage =
  | "Before application"
  | "Before paying"
  | "Before visa";

export type BangladeshPreparationItem = {
  detail: string;
  id: string;
  label: string;
  stage: PreparationStage;
};

export type BangladeshFundingPreparation = {
  checkedAt: string;
  countrySlug: "uk" | "germany" | "canada" | "australia" | "usa";
  evidenceRule: string;
  reviewBy: string;
  sourceTitle: string;
  sourceUrl: string;
  timingRule: string;
};

const checkedAt = "2026-07-21";
const reviewBy = "2026-08-20";

const commonItems: BangladeshPreparationItem[] = [
  {
    id: "sponsor-map",
    stage: "Before application",
    label: "Name the real funding parties",
    detail:
      "List the student, each parent or other sponsor, scholarship, and loan separately. Record who owns each account and how the student is related to every sponsor.",
  },
  {
    id: "source-trail",
    stage: "Before application",
    label: "Build a source-of-funds trail",
    detail:
      "Keep the documents that explain salary, business income, savings growth, education loans, asset sales, or gifts. A balance alone may not explain how the money became available.",
  },
  {
    id: "academic-file",
    stage: "Before application",
    label: "Prepare one consistent academic file",
    detail:
      "Check passport spelling against certificates, transcripts, translations, references, and the CV. Resolve name or date differences before a deadline is close.",
  },
  {
    id: "english-calendar",
    stage: "Before application",
    label: "Work backwards from the intake",
    detail:
      "Place the English test, result date, application deadline, scholarship deadline, and visa preparation window on one calendar, with time for one realistic retake.",
  },
  {
    id: "payment-risk",
    stage: "Before paying",
    label: "Record every payment condition",
    detail:
      "Save the application-fee, tuition-deposit, credit-to-tuition, refund, deferral, and visa-refusal terms before remitting money. Mark which amounts can be lost.",
  },
  {
    id: "currency-buffer",
    stage: "Before paying",
    label: "Keep a currency and bank-charge buffer",
    detail:
      "Recalculate the BDT requirement with a current bank rate before each payment. Include remittance charges and do not treat a dated planning rate as a guaranteed transaction rate.",
  },
  {
    id: "visa-copy",
    stage: "Before visa",
    label: "Reopen the official checklist",
    detail:
      "Use the exact destination, institution, applicant, and dependant situation. Save the version used and recheck it immediately before submission.",
  },
];

const fundingPreparation: Record<
  BangladeshFundingPreparation["countrySlug"],
  BangladeshFundingPreparation
> = {
  uk: {
    countrySlug: "uk",
    checkedAt,
    reviewBy,
    evidenceRule:
      "The UK accepts specified sources such as the student's own money, a parent's money with the parent's consent letter, qualifying student loans, or official sponsorship. Parent-held funds must be in an account the parent controls.",
    timingRule:
      "Required funds normally must be held for 28 consecutive days, and the most recent financial evidence must be no more than 31 days old on the visa-application date.",
    sourceTitle: "Financial evidence for Student visa applicants",
    sourceUrl:
      "https://www.gov.uk/guidance/financial-evidence-for-student-and-child-student-route-applicants",
  },
  germany: {
    countrySlug: "germany",
    checkedAt,
    reviewBy,
    evidenceRule:
      "The German Embassy Dhaka currently lists a qualifying scholarship, a formal declaration from a sponsor living in Germany, or a blocked account in the applicant's name as study-visa funding routes.",
    timingRule:
      "Open and fund the selected route early enough to obtain the required official confirmation before the visa appointment. Provider fees sit outside the blocked amount and closing the account can require the beneficiary's approval.",
    sourceTitle: "German Embassy Dhaka study-visa information",
    sourceUrl: "https://dhaka.diplo.de/bd-en/service/2685884-2685884",
  },
  canada: {
    countrySlug: "canada",
    checkedAt,
    reviewBy,
    evidenceRule:
      "IRCC lists common evidence including four months of bank statements, education loans, tuition or housing payment evidence, and a letter from the person or institution providing money accompanied by proof of the funds.",
    timingRule:
      "Show enough resources for the first year and explain how a programme longer than one year will be financed. Tuition and transportation sit outside the published living-expense amount.",
    sourceTitle: "IRCC proof of financial support",
    sourceUrl:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html",
  },
  australia: {
    countrySlug: "australia",
    checkedAt,
    reviewBy,
    evidenceRule:
      "If another person supplies the funds, Home Affairs asks for relationship evidence, identity documents, and relevant prior-support evidence. Deposit evidence should explain the source and history of the money; a one-day balance certificate is not enough by itself.",
    timingRule:
      "Use Home Affairs' document-checklist tool for the applicant's passport country and education provider. Where financial evidence is required, attach it when applying rather than relying on a later request.",
    sourceTitle: "Student visa (subclass 500)",
    sourceUrl:
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500",
  },
  usa: {
    countrySlug: "usa",
    checkedAt,
    reviewBy,
    evidenceRule:
      "The school must receive evidence of financial ability before issuing Form I-20. The institution's tuition, living, books, and travel estimate controls, and acceptable sponsor evidence is therefore school-specific.",
    timingRule:
      "Obtain the university's financial-certification instructions after admission and before the I-20 request. Do not count future US employment as first-year funding evidence.",
    sourceTitle: "Financial ability",
    sourceUrl:
      "https://studyinthestates.dhs.gov/students/prepare/financial-ability",
  },
};

export function getBangladeshFundingPreparation(countrySlug: string) {
  return fundingPreparation[
    countrySlug as BangladeshFundingPreparation["countrySlug"]
  ];
}

export function getBangladeshPreparationItems() {
  return commonItems;
}
