export type ResearchClaimKind =
  | "sourced-fact"
  | "derived-planning-calculation"
  | "institution-specific-unknown";

export type ResearchFact = {
  authority: string;
  checkedAt: string;
  claimKind: ResearchClaimKind;
  display: string;
  effectiveFrom?: string;
  notes?: string;
  publicationStatus?: "published" | "unknown";
  reviewBy: string;
  sourceTitle: string;
  sourceUrl: string;
  value?: number;
  unit?: string;
  currency?: "AUD" | "CAD" | "EUR" | "GBP" | "USD";
};

export type ScholarshipResearchRecord = {
  applicationRoute: string;
  bangladeshEligibility: string;
  checkedAt: string;
  countrySlug: CountryResearchSlug;
  coverage: string;
  deadline: string;
  name: string;
  realism: string;
  sourceTitle: string;
  sourceUrl: string;
  studyLevel: string;
  type: "named-award" | "official-research-route";
};

export type CountryResearchSlug = "australia" | "canada" | "germany" | "uk" | "usa";

export type CountryResearch = {
  slug: CountryResearchSlug;
  name: string;
  currency: "AUD" | "CAD" | "EUR" | "GBP" | "USD";
  bdtRate: ResearchFact;
  decision: {
    fit: string;
    caution: string;
    advantages: string[];
    risks: string[];
  };
  education: {
    undergraduate: string;
    postgraduate: string;
    bangladeshCaveat: string;
  };
  costs: {
    tuitionUndergraduate: ResearchFact;
    tuitionPostgraduate: ResearchFact;
    living: ResearchFact;
    proofOfFunds: ResearchFact;
    visaFee: ResearchFact;
  };
  work: ResearchFact;
  postStudy: ResearchFact;
  scholarships: ScholarshipResearchRecord[];
  parentChecklist: string[];
  nextActions: string[];
};

const checkedAt = "2026-07-20";
const criticalReviewBy = "2026-07-27";
const policyReviewBy = "2026-08-19";
const planningReviewBy = "2026-09-18";

function unknown(display: string, sourceUrl: string, sourceTitle: string): ResearchFact {
  return {
    authority: "Institution or programme provider",
    checkedAt,
    claimKind: "institution-specific-unknown",
    display,
    reviewBy: planningReviewBy,
    sourceTitle,
    sourceUrl,
  };
}

const bankRates: Record<CountryResearchSlug, ResearchFact> = {
  uk: {
    authority: "AB Bank",
    checkedAt,
    claimKind: "sourced-fact",
    currency: "GBP",
    display: "GBP 1 = BDT 167.7722",
    effectiveFrom: "2026-07-05",
    notes: "Student-file/reference planning snapshot. The bank's transaction rate and charges can differ.",
    reviewBy: criticalReviewBy,
    sourceTitle: "AB Bank rate sheet, 5 July 2026",
    sourceUrl: "https://abbl.com/wp-content/uploads/2026/07/RATE-SHEET-FOR-JULY-5-2026.pdf",
    unit: "BDT per GBP",
    value: 167.7722,
  },
  germany: {
    authority: "AB Bank",
    checkedAt,
    claimKind: "sourced-fact",
    currency: "EUR",
    display: "EUR 1 = BDT 143.4309",
    effectiveFrom: "2026-07-05",
    notes: "Student-file/reference planning snapshot. The bank's transaction rate and charges can differ.",
    reviewBy: criticalReviewBy,
    sourceTitle: "AB Bank rate sheet, 5 July 2026",
    sourceUrl: "https://abbl.com/wp-content/uploads/2026/07/RATE-SHEET-FOR-JULY-5-2026.pdf",
    unit: "BDT per EUR",
    value: 143.4309,
  },
  canada: {
    authority: "Eastern Bank PLC",
    checkedAt,
    claimKind: "sourced-fact",
    currency: "CAD",
    display: "CAD 1 = BDT 88.5897",
    effectiveFrom: "2026-07-06",
    notes: "Student-file/reference planning snapshot. The bank's transaction rate and charges can differ.",
    reviewBy: criticalReviewBy,
    sourceTitle: "EBL exchange rate, 6 July 2026",
    sourceUrl: "https://www.ebl.com.bd/assets/other/exchange/Exchange_Rate_06_July_2026.pdf",
    unit: "BDT per CAD",
    value: 88.5897,
  },
  australia: {
    authority: "Eastern Bank PLC",
    checkedAt,
    claimKind: "sourced-fact",
    currency: "AUD",
    display: "AUD 1 = BDT 85.2702",
    effectiveFrom: "2026-07-06",
    notes: "Student-file/reference planning snapshot. The bank's transaction rate and charges can differ.",
    reviewBy: criticalReviewBy,
    sourceTitle: "EBL exchange rate, 6 July 2026",
    sourceUrl: "https://www.ebl.com.bd/assets/other/exchange/Exchange_Rate_06_July_2026.pdf",
    unit: "BDT per AUD",
    value: 85.2702,
  },
  usa: {
    authority: "AB Bank",
    checkedAt,
    claimKind: "sourced-fact",
    currency: "USD",
    display: "USD 1 = BDT 123.9000",
    effectiveFrom: "2026-07-05",
    notes: "Student-file/reference planning snapshot. The bank's transaction rate and charges can differ.",
    reviewBy: criticalReviewBy,
    sourceTitle: "AB Bank rate sheet, 5 July 2026",
    sourceUrl: "https://abbl.com/wp-content/uploads/2026/07/RATE-SHEET-FOR-JULY-5-2026.pdf",
    unit: "BDT per USD",
    value: 123.9,
  },
};

const countryResearch: Record<CountryResearchSlug, CountryResearch> = {
  uk: {
    slug: "uk",
    name: "United Kingdom",
    currency: "GBP",
    bdtRate: bankRates.uk,
    decision: {
      fit: "Useful for students who want a shorter taught master's route, can fund a high first year, and have a programme-specific shortlist.",
      caution: "A low family budget or scholarship-dependent plan is fragile because tuition and living costs are both material before part-time income.",
      advantages: ["Published national tuition and living-cost planning ranges", "Large English-taught programme market", "Named Bangladesh route for Chevening"],
      risks: ["London materially raises living costs", "Course fee and any deposit remain institution-specific", "Visa funds are a minimum, not a complete family budget"],
    },
    education: {
      undergraduate: "HSC/Alim acceptance and any foundation requirement vary by university and programme; use the institution's Bangladesh entry page.",
      postgraduate: "A recognised bachelor's degree may support direct master's entry, but classification, prerequisites and English thresholds remain programme-specific.",
      bangladeshCaveat: "Do not generalise one university's HSC, bachelor-equivalence or English waiver policy to another.",
    },
    costs: {
      tuitionUndergraduate: { authority: "British Council Study UK", checkedAt, claimKind: "sourced-fact", currency: "GBP", display: "GBP 11,400-38,000 per year", reviewBy: planningReviewBy, sourceTitle: "Cost of studying in the UK", sourceUrl: "https://study-uk.britishcouncil.org/moving-uk/cost-studying", unit: "per year" },
      tuitionPostgraduate: { authority: "British Council Study UK", checkedAt, claimKind: "sourced-fact", currency: "GBP", display: "GBP 9,000-30,000 for typical postgraduate tuition", reviewBy: planningReviewBy, sourceTitle: "Cost of studying in the UK", sourceUrl: "https://study-uk.britishcouncil.org/moving-uk/cost-studying", unit: "course/year benchmark" },
      living: { authority: "British Council Study UK", checkedAt, claimKind: "sourced-fact", currency: "GBP", display: "GBP 1,300-1,400/month in London; GBP 900-1,300 elsewhere", reviewBy: planningReviewBy, sourceTitle: "Cost of studying in the UK", sourceUrl: "https://study-uk.britishcouncil.org/moving-uk/cost-studying", unit: "per month" },
      proofOfFunds: { authority: "UK Visas and Immigration", checkedAt, claimKind: "sourced-fact", currency: "GBP", display: "GBP 1,529/month in London or GBP 1,171/month elsewhere, up to 9 months; normally held 28 consecutive days", reviewBy: criticalReviewBy, sourceTitle: "Student visa: money you need", sourceUrl: "https://www.gov.uk/student-visa/money", unit: "outside-London 9-month floor", value: 10539 },
      visaFee: unknown("Use the current GOV.UK application page; surcharge depends on visa duration and circumstances.", "https://www.gov.uk/student-visa", "Student visa"),
    },
    work: { authority: "British Council Study UK", checkedAt, claimKind: "sourced-fact", display: "Most eligible students can work up to 20 hours per week during term time; check the exact visa condition.", reviewBy: policyReviewBy, sourceTitle: "Cost of studying in the UK", sourceUrl: "https://study-uk.britishcouncil.org/moving-uk/cost-studying" },
    postStudy: { authority: "UK Visas and Immigration", checkedAt, claimKind: "sourced-fact", display: "A Graduate visa route exists for eligible graduates; duration and eligibility depend on the application date and current rules.", reviewBy: criticalReviewBy, sourceTitle: "Graduate visa", sourceUrl: "https://www.gov.uk/graduate-visa" },
    scholarships: [{ type: "named-award", countrySlug: "uk", name: "Chevening Scholarship - Bangladesh", studyLevel: "One-year taught master's", bangladeshEligibility: "Bangladesh has a country application route; the applicant must meet the current Chevening criteria.", coverage: "Chevening describes the award as fully funded; confirm the current allowance and permitted course terms.", deadline: "Annual cycle; use the live Bangladesh page for opening and closing dates.", applicationRoute: "Apply through Chevening and separately meet the university/course requirements.", realism: "Do not include it in the base budget before an award is confirmed. It is competitive and requires a credible leadership and post-study plan.", checkedAt, sourceTitle: "Chevening in Bangladesh", sourceUrl: "https://www.chevening.org/scholarship/bangladesh/" }],
    parentChecklist: ["Price the exact course, deposit and refund terms", "Keep the 28-day funds rule separate from normal spending", "Add surcharge, visa, travel and a currency buffer", "Do not rely on term-time work to close the funding gap"],
    nextActions: ["Choose an exact programme and city", "Download the current fee and deposit pages", "Build London and non-London BDT scenarios", "Map English and scholarship deadlines before paying"],
  },
  germany: {
    slug: "germany", name: "Germany", currency: "EUR", bdtRate: bankRates.germany,
    decision: { fit: "Strong value route for organised applicants who can verify qualification recognition, language, programme fit and blocked-account timing.", caution: "Low tuition does not remove the need for living funds, semester contributions, insurance and housing cash.", advantages: ["Most state bachelor's and many master's programmes generally charge no tuition", "A clearly published 2026 blocked-account benchmark", "DAAD provides an official scholarship database"], risks: ["Baden-Wurttemberg and some Bavarian institutions can charge non-EU tuition", "English-taught availability varies sharply by level and subject", "Admission and qualification recognition can require extra steps"] },
    education: { undergraduate: "HSC/Alim may not always support direct bachelor entry; check DAAD admission requirements and the exact institution for Studienkolleg or other pathways.", postgraduate: "A relevant recognised bachelor's degree and programme prerequisites control direct master's entry; language requirements vary.", bangladeshCaveat: "Use DAAD's admission database and the university's current Bangladesh-facing requirements; do not assume direct entry from a generic country statement." },
    costs: {
      tuitionUndergraduate: { authority: "DAAD", checkedAt, claimKind: "sourced-fact", currency: "EUR", display: "Most state programmes generally have no tuition; exceptions include EUR 1,500/semester for many non-EU students in Baden-Wurttemberg.", reviewBy: planningReviewBy, sourceTitle: "Costs of education and living", sourceUrl: "https://www.daad.de/en/studying-in-germany/living-in-germany/finances/", unit: "programme/semester" },
      tuitionPostgraduate: { authority: "DAAD", checkedAt, claimKind: "sourced-fact", currency: "EUR", display: "Many state master's programmes have no tuition, but non-consecutive, private and institution-specific fees can be substantial.", reviewBy: planningReviewBy, sourceTitle: "Costs of education and living", sourceUrl: "https://www.daad.de/en/studying-in-germany/living-in-germany/finances/" },
      living: { authority: "DAAD", checkedAt, claimKind: "sourced-fact", currency: "EUR", display: "About EUR 900-1,200 per month as a planning range", reviewBy: planningReviewBy, sourceTitle: "Costs of education and living", sourceUrl: "https://www.daad.de/en/studying-in-germany/living-in-germany/finances/", unit: "per month" },
      proofOfFunds: { authority: "German Embassy Dhaka", checkedAt, claimKind: "sourced-fact", currency: "EUR", display: "EUR 11,904 blocked account for 2026, with EUR 992 monthly disposal", effectiveFrom: "2026-01-01", reviewBy: criticalReviewBy, sourceTitle: "Visa for studying", sourceUrl: "https://dhaka.diplo.de/bd-en/service/2685884-2685884", unit: "12 months", value: 11904 },
      visaFee: unknown("Confirm the current national-visa fee and payment method with the German Embassy Dhaka.", "https://dhaka.diplo.de/bd-en/service/2685884-2685884", "Visa for studying"),
    },
    work: { authority: "Make it in Germany", checkedAt, claimKind: "sourced-fact", display: "Third-country students may work 140 full or 280 half days per year, or up to 20 hours/week during lecture periods under the official alternative framing.", reviewBy: policyReviewBy, sourceTitle: "Study and work", sourceUrl: "https://www.make-it-in-germany.com/en/study-vocational-training/studies-in-germany/work" },
    postStudy: { authority: "Make it in Germany", checkedAt, claimKind: "sourced-fact", display: "Graduates can use the official residence route to seek qualified employment; check current conditions before planning around it.", reviewBy: policyReviewBy, sourceTitle: "Prospects after graduation", sourceUrl: "https://www.make-it-in-germany.com/en/study-vocational-training/studies-in-germany/prospects-after" },
    scholarships: [{ type: "official-research-route", countrySlug: "germany", name: "DAAD scholarship database", studyLevel: "Bachelor's, master's, doctoral and research routes vary by call", bangladeshEligibility: "Filter by country of origin and verify Bangladesh eligibility inside the exact call.", coverage: "Stipend, insurance, travel or tuition support varies by programme; no common award value is assumed.", deadline: "Call-specific.", applicationRoute: "Use the DAAD database, open the exact programme and follow that programme's application route.", realism: "A research route, not one scholarship. Only a matching live call should enter a funding plan.", checkedAt, sourceTitle: "DAAD scholarship database", sourceUrl: "https://www.daad.de/en/studying-in-germany/scholarships/" }],
    parentChecklist: ["Confirm whether tuition applies in the state and institution", "Prepare blocked-account evidence early", "Budget semester contribution, insurance and housing deposit", "Check qualification recognition before paying an application service"],
    nextActions: ["Run the DAAD admission check", "Choose language, level and exact programme", "Price the city and housing deposit", "Confirm blocked-account and visa-document timing in Dhaka"],
  },
  canada: {
    slug: "canada", name: "Canada", currency: "CAD", bdtRate: bankRates.canada,
    decision: { fit: "Best considered by students who can fund tuition plus the separate living-funds requirement and verify the exact programme's permit/PGWP position.", caution: "A scholarship-dependent or part-time-work-dependent plan is exposed because tuition is high and work eligibility has conditions.", advantages: ["Official national tuition benchmarks are available", "A clear current living-funds threshold", "Up to 24 hours/week off-campus for eligible students during study periods"], risks: ["PGWP eligibility is programme and institution sensitive", "Toronto and Vancouver can exceed generic living budgets", "Average tuition is context, not a university quote"] },
    education: { undergraduate: "HSC/Alim subject prerequisites, grade conversion and English requirements are institution-specific.", postgraduate: "A relevant bachelor's degree, grade threshold and prerequisites vary by programme; some professional routes require extra tests or experience.", bangladeshCaveat: "Use the exact institution's Bangladesh entry page when available, and treat a missing country page as an explicit unknown." },
    costs: {
      tuitionUndergraduate: { authority: "Statistics Canada", checkedAt, claimKind: "sourced-fact", currency: "CAD", display: "CAD 41,746 average annual international undergraduate tuition (contextual benchmark)", effectiveFrom: "2025-09-01", reviewBy: planningReviewBy, sourceTitle: "Canadian and international tuition fees by level of study", sourceUrl: "https://www150.statcan.gc.ca/n1/en/catalogue/3710022601", unit: "annual average" },
      tuitionPostgraduate: { authority: "Statistics Canada", checkedAt, claimKind: "sourced-fact", currency: "CAD", display: "CAD 24,028 average annual international graduate tuition (contextual benchmark)", effectiveFrom: "2025-09-01", reviewBy: planningReviewBy, sourceTitle: "Canadian and international tuition fees by level of study", sourceUrl: "https://www150.statcan.gc.ca/n1/en/catalogue/3710022601", unit: "annual average" },
      living: { authority: "Immigration, Refugees and Citizenship Canada", checkedAt, claimKind: "sourced-fact", currency: "CAD", display: "Use at least the CAD 22,895 visa living-funds figure as a floor, then replace it with a city budget.", reviewBy: criticalReviewBy, sourceTitle: "Study permit financial support", sourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html", unit: "first year" },
      proofOfFunds: { authority: "Immigration, Refugees and Citizenship Canada", checkedAt, claimKind: "sourced-fact", currency: "CAD", display: "CAD 22,895 for one person for applications on or after 1 September 2025, excluding tuition and transportation", effectiveFrom: "2025-09-01", reviewBy: criticalReviewBy, sourceTitle: "Study permit financial support", sourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html", unit: "first year", value: 22895 },
      visaFee: unknown("Confirm the study-permit, biometrics and any medical/other charges on the live IRCC fee pages.", "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html", "Study permit"),
    },
    work: { authority: "Immigration, Refugees and Citizenship Canada", checkedAt, claimKind: "sourced-fact", display: "Eligible students may work up to 24 hours/week off campus during academic sessions and full-time during scheduled breaks.", reviewBy: criticalReviewBy, sourceTitle: "Work off campus as an international student", sourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html" },
    postStudy: { authority: "Immigration, Refugees and Citizenship Canada", checkedAt, claimKind: "sourced-fact", display: "PGWP eligibility must be checked against the exact DLI, programme, level and any current field-of-study rule.", reviewBy: criticalReviewBy, sourceTitle: "PGWP eligibility", sourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/eligibility.html" },
    scholarships: [{ type: "official-research-route", countrySlug: "canada", name: "EduCanada awards for non-Canadians", studyLevel: "Varies by named programme", bangladeshEligibility: "Not every programme includes Bangladesh; verify the country list in the exact award.", coverage: "Varies by programme and may be an exchange or institutional nomination rather than direct degree funding.", deadline: "Programme-specific.", applicationRoute: "Open a named programme and confirm whether the student or a Canadian institution applies.", realism: "Do not treat the directory as a scholarship offer. Use only a named award whose country, level and application route match.", checkedAt, sourceTitle: "Scholarships for international applicants", sourceUrl: "https://www.educanada.ca/scholarships-bourses/non_can/index.aspx?lang=eng" }],
    parentChecklist: ["Add tuition and transportation on top of living funds", "Check DLI and PGWP eligibility for the exact programme", "Budget health insurance and housing by province", "Do not use expected wages as proof of affordability"],
    nextActions: ["Choose a programme and verify DLI/PGWP status", "Download its international fee schedule", "Build a city-level living budget", "Check scholarship and admission deadlines separately"],
  },
  australia: {
    slug: "australia", name: "Australia", currency: "AUD", bdtRate: bankRates.australia,
    decision: { fit: "A possible route for families able to fund provider-specific tuition plus a high living-funds and visa-cost floor.", caution: "No safe national tuition range is used; affordability cannot be decided without a CRICOS course and provider quote.", advantages: ["CRICOS provides an official course/provider verification route", "Current student-work limit is explicit", "Australia Awards has a Bangladesh country route"], risks: ["Tuition is provider/course specific", "The visa charge is a material sunk cost", "Living-funds evidence is not the same as the full first-year cash total"] },
    education: { undergraduate: "HSC/Alim entry, prerequisites and pathway requirements vary by provider and course.", postgraduate: "Relevant bachelor study, grades, experience and English requirements are course-specific.", bangladeshCaveat: "Verify the provider and course in CRICOS, then use the provider's Bangladesh entry guidance where available." },
    costs: {
      tuitionUndergraduate: unknown("Use the exact CRICOS course and provider fee page; StudyJatra does not publish a fabricated national range.", "https://cricos.education.gov.au/", "CRICOS"),
      tuitionPostgraduate: unknown("Use the exact CRICOS course and provider fee page; StudyJatra does not publish a fabricated national range.", "https://cricos.education.gov.au/", "CRICOS"),
      living: { authority: "Australian Department of Home Affairs", checkedAt, claimKind: "sourced-fact", currency: "AUD", display: "AUD 29,710 student living-cost amount is a visa floor; actual city costs can be higher.", reviewBy: criticalReviewBy, sourceTitle: "Student visa (subclass 500)", sourceUrl: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500", unit: "annual visa amount" },
      proofOfFunds: { authority: "Australian Department of Home Affairs", checkedAt, claimKind: "sourced-fact", currency: "AUD", display: "AUD 29,710 for the student, plus travel and course-fee evidence as applicable", reviewBy: criticalReviewBy, sourceTitle: "Student visa (subclass 500)", sourceUrl: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500", unit: "annual living amount", value: 29710 },
      visaFee: { authority: "Australian Department of Home Affairs", checkedAt, claimKind: "sourced-fact", currency: "AUD", display: "From AUD 2,500 for the main applicant; limited concessions apply", effectiveFrom: "2026-07-01", reviewBy: criticalReviewBy, sourceTitle: "Student visa (subclass 500)", sourceUrl: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500", unit: "application charge", value: 2500 },
    },
    work: { authority: "Australian Department of Home Affairs", checkedAt, claimKind: "sourced-fact", display: "Up to 48 hours per fortnight while the course is in session; research master's and doctoral exceptions are described on the official page.", reviewBy: criticalReviewBy, sourceTitle: "Student visa (subclass 500)", sourceUrl: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500" },
    postStudy: { authority: "Australian Department of Home Affairs", checkedAt, claimKind: "sourced-fact", display: "Temporary graduate options depend on the completed qualification and current stream rules; verify before relying on duration.", reviewBy: criticalReviewBy, sourceTitle: "Temporary Graduate visa", sourceUrl: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/temporary-graduate-485" },
    scholarships: [{ type: "named-award", countrySlug: "australia", name: "Australia Awards Scholarships - Bangladesh", studyLevel: "Current Bangladesh intake priorities control eligible study", bangladeshEligibility: "Bangladesh is a participating-country route; applicants must meet the current country profile.", coverage: "The official programme describes tuition, travel, establishment, health cover and living support, subject to award terms.", deadline: "For study commencing in 2027, the observed official window was 1 February-30 April 2026 and is now closed.", applicationRoute: "Follow the Bangladesh country profile and OASIS application instructions for the next announced round.", realism: "Competitive and development-focused; do not count it in the base budget before an award.", checkedAt, sourceTitle: "Australia Awards - Bangladesh", sourceUrl: "https://www.dfat.gov.au/people-to-people/australia-awards/participating-countries/bangladesh-information-for-intake" }],
    parentChecklist: ["Verify the course in CRICOS", "Add provider tuition to the living-funds floor", "Treat the visa charge as money at risk once paid", "Check OSHC, deposit and refund terms before remittance"],
    nextActions: ["Select an exact CRICOS course", "Download the provider fee and refund policy", "Add OSHC, visa, travel and housing setup", "Check Genuine Student evidence and timeline"],
  },
  usa: {
    slug: "usa", name: "USA", currency: "USD", bdtRate: bankRates.usa,
    decision: { fit: "Suitable only after a university issues a credible programme cost-of-attendance and funding picture.", caution: "There is no honest national international-student cost range; each school's cost and I-20 funding requirement controls.", advantages: ["Large programme and research market", "Assistantships can materially change some graduate/doctoral offers", "Official school and visa verification routes are available"], risks: ["Costs vary too widely for a national affordability claim", "Off-campus work is restricted and requires authorization", "Many undergraduate awards are partial"] },
    education: { undergraduate: "HSC/Alim evaluation, testing policy, prerequisites and English thresholds vary by institution.", postgraduate: "A relevant bachelor's degree, prerequisites, test policy and research fit are programme-specific.", bangladeshCaveat: "Use each institution's international admission page and ask how Bangladesh credentials are evaluated; do not infer from another university." },
    costs: {
      tuitionUndergraduate: unknown("Use the university's current official cost of attendance and programme fee page.", "https://educationusa.state.gov/your-5-steps-us-study/finance-your-studies/undergraduate", "EducationUSA undergraduate finance"),
      tuitionPostgraduate: unknown("Use the university/department's current official cost of attendance, tuition and funding offer.", "https://educationusa.state.gov/your-5-steps-us-study/finance-your-studies/graduate", "EducationUSA graduate finance"),
      living: unknown("Use the university's official cost-of-attendance housing, food, insurance, books and personal-expense lines.", "https://studyinthestates.dhs.gov/students/prepare/financial-ability", "Financial ability"),
      proofOfFunds: { authority: "US Department of Homeland Security", checkedAt, claimKind: "sourced-fact", currency: "USD", display: "The school must collect evidence covering tuition, books, living expenses and travel before issuing Form I-20; the institution's amount controls.", reviewBy: criticalReviewBy, sourceTitle: "Financial ability", sourceUrl: "https://studyinthestates.dhs.gov/students/prepare/financial-ability", unit: "institution-specific" },
      visaFee: unknown("Confirm the current visa application and SEVIS I-901 fees on the official pages.", "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html", "Student visa"),
    },
    work: { authority: "US Department of Homeland Security", checkedAt, claimKind: "sourced-fact", display: "F-1 on-campus work is limited to 20 hours/week while school is in session. Off-campus work is restricted and requires the relevant authorization.", reviewBy: criticalReviewBy, sourceTitle: "Working in the United States", sourceUrl: "https://studyinthestates.dhs.gov/students/resources/working" },
    postStudy: { authority: "US Department of Homeland Security", checkedAt, claimKind: "sourced-fact", display: "Eligible F-1 students may use authorized practical-training routes; exact OPT/STEM eligibility depends on programme, timing and authorization.", reviewBy: criticalReviewBy, sourceTitle: "Training opportunities", sourceUrl: "https://studyinthestates.dhs.gov/students/training-opportunities-in-the-united-states" },
    scholarships: [{ type: "official-research-route", countrySlug: "usa", name: "EducationUSA financial-aid search", studyLevel: "Undergraduate and graduate opportunities vary", bangladeshEligibility: "Filter each named award and institution for citizenship eligibility; the directory itself is not an award.", coverage: "Ranges from partial awards to assistantships or full packages; exact official terms control.", deadline: "Institution or award-specific.", applicationRoute: "Open a named result, then verify it on the sponsoring institution's official page.", realism: "EducationUSA warns that many undergraduate scholarships are partial. Base affordability on confirmed net cost, not a hoped-for award.", checkedAt, sourceTitle: "Find financial aid", sourceUrl: "https://educationusa.state.gov/find-financial-aid" }],
    parentChecklist: ["Use the official cost of attendance and I-20 amount", "Separate grants from loans, campus work and conditional assistantships", "Add insurance, travel, SEVIS and visa costs", "Do not plan around unauthorized off-campus work"],
    nextActions: ["Select an exact programme and university", "Download cost-of-attendance and funding pages", "Ask for the I-20 funding amount and award conditions", "Verify SEVP certification and visa timeline"],
  },
};

export function getCountryResearch(slug: string) {
  const country = countryResearch[slug as CountryResearchSlug];
  return country ? withPublicationStatus(country) : undefined;
}

export function getAllCountryResearch() {
  return Object.values(countryResearch).map(withPublicationStatus);
}

function withPublicationStatus(country: CountryResearch): CountryResearch {
  const fact = (item: ResearchFact): ResearchFact => ({
    ...item,
    publicationStatus: item.claimKind === "institution-specific-unknown" ? "unknown" : "published",
  });

  return {
    ...country,
    bdtRate: fact(country.bdtRate),
    costs: {
      tuitionUndergraduate: fact(country.costs.tuitionUndergraduate),
      tuitionPostgraduate: fact(country.costs.tuitionPostgraduate),
      living: fact(country.costs.living),
      proofOfFunds: fact(country.costs.proofOfFunds),
      visaFee: fact(country.costs.visaFee),
    },
    work: fact(country.work),
    postStudy: fact(country.postStudy),
  };
}

export function getScholarshipResearchRecords() {
  return getAllCountryResearch().flatMap((country) => country.scholarships);
}

export function getTuitionFact(country: CountryResearch, level: string) {
  return level === "Undergraduate"
    ? country.costs.tuitionUndergraduate
    : country.costs.tuitionPostgraduate;
}

export type BudgetAssessment = {
  status: "plausible" | "funding-gap" | "programme-quote-required" | "budget-not-entered";
  label: string;
  explanation: string;
  planningFloorBdt: number | null;
};

export function getBudgetAssessment(
  slug: string,
  level: string,
  familyBudgetBdt: number,
): BudgetAssessment {
  const country = getCountryResearch(slug);
  if (!country || familyBudgetBdt <= 0) {
    return { status: "budget-not-entered", label: "Add family budget", explanation: "Enter the family funding available for year one to compare it with sourced planning inputs.", planningFloorBdt: null };
  }

  const rate = country.bdtRate.value ?? 0;
  const floors: Partial<Record<CountryResearchSlug, { undergraduate: number | null; postgraduate: number | null }>> = {
    germany: { undergraduate: 11904, postgraduate: 11904 },
    uk: { undergraduate: 11400 + 1171 * 9, postgraduate: 9000 + 1171 * 9 },
    canada: { undergraduate: 41746 + 22895, postgraduate: 24028 + 22895 },
    australia: { undergraduate: null, postgraduate: null },
    usa: { undergraduate: null, postgraduate: null },
  };
  const localFloor = level === "Undergraduate"
    ? floors[country.slug]?.undergraduate
    : floors[country.slug]?.postgraduate;

  if (!localFloor || !rate) {
    return {
      status: "programme-quote-required",
      label: "Programme quote required",
      explanation: `${country.name} cannot be assessed from a national tuition range. Add the official programme cost before deciding affordability.`,
      planningFloorBdt: null,
    };
  }

  const planningFloorBdt = Math.round(localFloor * rate);
  const hasBuffer = familyBudgetBdt >= planningFloorBdt * 1.1;
  return hasBuffer
    ? { status: "plausible", label: "Plausible for deeper research", explanation: "The entered budget clears a conservative sourced floor plus a 10% FX/setup buffer. It is not a full programme quote.", planningFloorBdt }
    : { status: "funding-gap", label: "Funding gap likely", explanation: "The entered budget does not clear the sourced tuition/living or visa-funds floor plus a 10% buffer. Scholarship or lower programme/city costs must be confirmed before payment.", planningFloorBdt };
}

export function formatBdtCompact(amount: number) {
  return `BDT ${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(amount)}`;
}
