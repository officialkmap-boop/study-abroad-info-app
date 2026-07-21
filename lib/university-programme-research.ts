import type { StudyTrackSlug } from "@/lib/decision-data";
import type { SourceRecord } from "@/lib/site-data";

export type ProgrammeResearchFact = {
  checkedAt: string;
  display: string;
  effectiveAt?: string;
  notes?: string;
  reviewBy: string;
  sourceTitle: string;
  sourceUrl: string;
  status: "published" | "unknown";
};

export type UniversityProgrammeResearch = {
  application: ProgrammeResearchFact;
  applicationFee: ProgrammeResearchFact;
  country: "Germany" | "UK" | "Canada" | "Australia" | "USA";
  depositAndRefund: ProgrammeResearchFact;
  entryRequirements: ProgrammeResearchFact;
  institutionType: "Public university";
  language: ProgrammeResearchFact;
  programmeName: string;
  programmeStructure: ProgrammeResearchFact;
  scholarships: ProgrammeResearchFact;
  specialisations: string[];
  track: StudyTrackSlug;
  tuition: ProgrammeResearchFact;
  universityName: string;
};

export type ProgrammeResearchReviewItem = {
  checkedAt: string;
  country: UniversityProgrammeResearch["country"];
  fields: string[];
  programmeName: string;
  reviewBy: string;
  sourceTitle: string;
  sourceUrl: string;
  status: "due-soon" | "overdue";
  universityName: string;
};

const checkedAt = "2026-07-20";
const policyReviewBy = "2026-08-19";
const programmeReviewBy = "2026-09-18";
const australiaCheckedAt = "2026-07-21";
const australiaPolicyReviewBy = "2026-08-20";
const australiaProgrammeReviewBy = "2026-09-19";
const usaCheckedAt = "2026-07-21";
const usaPolicyReviewBy = "2026-08-20";
const usaProgrammeReviewBy = "2026-09-19";

type ProgrammeResearchFactMetadata = Partial<
  Pick<
    ProgrammeResearchFact,
    "checkedAt" | "effectiveAt" | "notes" | "reviewBy"
  >
>;

function fact(
  display: string,
  sourceTitle: string,
  sourceUrl: string,
  reviewBy = programmeReviewBy,
  metadata?: ProgrammeResearchFactMetadata,
): ProgrammeResearchFact {
  return {
    checkedAt,
    display,
    reviewBy,
    sourceTitle,
    sourceUrl,
    status: "published",
    ...metadata,
  };
}

function unknown(
  display: string,
  sourceTitle: string,
  sourceUrl: string,
  metadata?: ProgrammeResearchFactMetadata,
): ProgrammeResearchFact {
  return {
    checkedAt,
    display,
    reviewBy: policyReviewBy,
    sourceTitle,
    sourceUrl,
    status: "unknown",
    ...metadata,
  };
}

function australiaFact(
  display: string,
  sourceTitle: string,
  sourceUrl: string,
  reviewBy = australiaProgrammeReviewBy,
  metadata?: ProgrammeResearchFactMetadata,
) {
  return fact(display, sourceTitle, sourceUrl, reviewBy, {
    checkedAt: australiaCheckedAt,
    ...metadata,
  });
}

function australiaUnknown(
  display: string,
  sourceTitle: string,
  sourceUrl: string,
  metadata?: ProgrammeResearchFactMetadata,
) {
  return unknown(display, sourceTitle, sourceUrl, {
    checkedAt: australiaCheckedAt,
    reviewBy: australiaPolicyReviewBy,
    ...metadata,
  });
}

function usaFact(
  display: string,
  sourceTitle: string,
  sourceUrl: string,
  reviewBy = usaProgrammeReviewBy,
  metadata?: ProgrammeResearchFactMetadata,
) {
  return fact(display, sourceTitle, sourceUrl, reviewBy, {
    checkedAt: usaCheckedAt,
    ...metadata,
  });
}

function usaUnknown(
  display: string,
  sourceTitle: string,
  sourceUrl: string,
  metadata?: ProgrammeResearchFactMetadata,
) {
  return unknown(display, sourceTitle, sourceUrl, {
    checkedAt: usaCheckedAt,
    reviewBy: usaPolicyReviewBy,
    ...metadata,
  });
}

const programmeResearch: UniversityProgrammeResearch[] = [
  {
    universityName: "Technical University of Munich",
    country: "Germany",
    programmeName: "M.Sc. Informatics",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: fact(
      "4 semesters, 120 ECTS, with flexible practice-led or research-led specialisation",
      "Informatics - Master of Science",
      "https://www.tum.de/en/studies/degree-programs/detail/informatics-master-of-science-msc",
    ),
    language: fact(
      "Usually taught in English; accepted English evidence must arrive by the application deadline",
      "Informatics - Master of Science",
      "https://www.tum.de/en/studies/degree-programs/detail/informatics-master-of-science-msc",
    ),
    tuition: fact(
      "EUR 6,000 per semester for newly enrolled international students from third countries, plus the semester fee; exemptions may apply",
      "Informatics - Master of Science",
      "https://www.tum.de/en/studies/degree-programs/detail/informatics-master-of-science-msc",
      policyReviewBy,
    ),
    application: fact(
      "Winter: 1 February-31 May. Summer: 1 October-30 November. International degrees generally require a uni-assist VPD.",
      "Informatics - Master of Science",
      "https://www.tum.de/en/studies/degree-programs/detail/informatics-master-of-science-msc",
      policyReviewBy,
    ),
    applicationFee: unknown(
      "The programme page does not state a separate application fee. Confirm any uni-assist or document-processing charge before submitting.",
      "Informatics - Master of Science",
      "https://www.tum.de/en/studies/degree-programs/detail/informatics-master-of-science-msc",
    ),
    depositAndRefund: unknown(
      "No programme deposit or refund rule is published on this page. Treat any later payment request according to the official offer and fee notices.",
      "Informatics - Master of Science",
      "https://www.tum.de/en/studies/degree-programs/detail/informatics-master-of-science-msc",
    ),
    entryRequirements: fact(
      "Recognised undergraduate degree plus TUM's two-stage aptitude assessment; the application includes curricular analysis, module catalogue, essay, motivation letter and English evidence",
      "Informatics - Master of Science",
      "https://www.tum.de/en/studies/degree-programs/detail/informatics-master-of-science-msc",
    ),
    scholarships: unknown(
      "No programme-specific scholarship value is published on this programme page. Search current TUM and external funding calls separately.",
      "Informatics - Master of Science",
      "https://www.tum.de/en/studies/degree-programs/detail/informatics-master-of-science-msc",
    ),
    specialisations: [
      "Machine learning and data analysis",
      "Software-intensive systems",
      "Security and privacy",
      "Networks and distributed systems",
    ],
  },
  {
    universityName: "RWTH Aachen University",
    country: "Germany",
    programmeName: "M.Sc. Computer Science",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: fact(
      "A flexible consecutive master's covering applied, technical, theoretical and interdisciplinary computer science",
      "Application for Master of Computer Science",
      "https://www.informatik.rwth-aachen.de/cms/informatik/studium/vor-dem-studium/bewerbungsinfos/~npqg/master-informatik/?lidx=1",
    ),
    language: fact(
      "Very good German is necessary because requirements and many application subjects are available only in German",
      "Start in the Computer Science master's programme",
      "https://sc.informatik.rwth-aachen.de/en/studium/master/informatik/start-ins-studium/",
    ),
    tuition: unknown(
      "The current programme page does not publish a programme tuition amount. Confirm the current semester contribution and any applicable charges before budgeting.",
      "Application for Master of Computer Science",
      "https://www.informatik.rwth-aachen.de/cms/informatik/studium/vor-dem-studium/bewerbungsinfos/~npqg/master-informatik/?lidx=1",
    ),
    application: fact(
      "For applicants from third countries: 1 March for winter entry and 1 September for summer entry",
      "Start in the Computer Science master's programme",
      "https://sc.informatik.rwth-aachen.de/en/studium/master/informatik/start-ins-studium/",
      policyReviewBy,
    ),
    applicationFee: unknown(
      "The reviewed programme pages do not state a separate application fee. Verify the live application portal before submission.",
      "Application for Master of Computer Science",
      "https://www.informatik.rwth-aachen.de/cms/informatik/studium/vor-dem-studium/bewerbungsinfos/~npqg/master-informatik/?lidx=1",
    ),
    depositAndRefund: unknown(
      "No programme deposit or refund rule is stated on the reviewed pages. Use the official admission and enrolment notices for any payment obligation.",
      "Application for Master of Computer Science",
      "https://www.informatik.rwth-aachen.de/cms/informatik/studium/vor-dem-studium/bewerbungsinfos/~npqg/master-informatik/?lidx=1",
    ),
    entryRequirements: fact(
      "A completed bachelor's degree and subject competencies across applied, technical and theoretical computer science; the faculty checks equivalence against its regulations",
      "Application for Master of Computer Science",
      "https://www.informatik.rwth-aachen.de/cms/informatik/studium/vor-dem-studium/bewerbungsinfos/~npqg/master-informatik/?lidx=1",
    ),
    scholarships: unknown(
      "No programme-specific scholarship amount is published on the reviewed Computer Science pages.",
      "Application for Master of Computer Science",
      "https://www.informatik.rwth-aachen.de/cms/informatik/studium/vor-dem-studium/bewerbungsinfos/~npqg/master-informatik/?lidx=1",
    ),
    specialisations: [
      "Applied computer science",
      "Technical computer science",
      "Theoretical computer science",
      "Software and systems",
    ],
  },
  {
    universityName: "University of Freiburg",
    country: "Germany",
    programmeName: "M.Sc. Computer Science",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: fact(
      "4 semesters and 120 ECTS with flexible specialisation",
      "Computer Science (M.Sc.)",
      "https://www.tf.uni-freiburg.de/en/study-programs/computer-science/m-sc-computer-science",
    ),
    language: fact(
      "English-taught international programme; current accepted evidence includes IELTS 7.0 or TOEFL iBT 95, with other listed alternatives",
      "Computer Science (M.Sc.)",
      "https://www.tf.uni-freiburg.de/en/study-programs/computer-science/m-sc-computer-science",
    ),
    tuition: fact(
      "EUR 1,500 per semester for non-EU/EEA international students, plus the regular semester fee; statutory exemptions may apply",
      "Tuition fees for international students",
      "https://uni-freiburg.de/en/studies/during-your-studies/tuition-fees-international-students/",
      policyReviewBy,
    ),
    application: fact(
      "Non-EU applicants: 15 April-31 May for winter entry and 1 November-15 December for summer entry",
      "Computer Science master's programme information",
      "https://uni-freiburg.de/en/studies/degree-programme/181/",
      policyReviewBy,
    ),
    applicationFee: unknown(
      "The programme information does not state a separate application fee. Confirm the live portal requirements before submitting.",
      "Computer Science (M.Sc.)",
      "https://www.tf.uni-freiburg.de/en/study-programs/computer-science/m-sc-computer-science",
    ),
    depositAndRefund: unknown(
      "No programme deposit or refund rule is published on the reviewed programme page.",
      "Computer Science (M.Sc.)",
      "https://www.tf.uni-freiburg.de/en/study-programs/computer-science/m-sc-computer-science",
    ),
    entryRequirements: fact(
      "Bachelor's degree in computer science or a similar subject, programme-specific academic prerequisites, English evidence and any required APS certificate by the deadline",
      "Computer Science (M.Sc.)",
      "https://www.tf.uni-freiburg.de/en/study-programs/computer-science/m-sc-computer-science",
    ),
    scholarships: unknown(
      "No programme-specific scholarship value is published on the reviewed programme page; funding calls require a separate current check.",
      "Computer Science (M.Sc.)",
      "https://www.tf.uni-freiburg.de/en/study-programs/computer-science/m-sc-computer-science",
    ),
    specialisations: [
      "Cognitive technical systems",
      "Cyber-physical systems",
      "Information systems",
      "Machine learning and robotics",
    ],
  },
  {
    universityName: "Freie Universität Berlin",
    country: "Germany",
    programmeName: "M.Sc. Computer Science",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: fact(
      "4 semesters with theoretical, practical, technical and applied computer science modules",
      "Computer Science",
      "https://www.fu-berlin.de/en/studium/studienangebot/master/informatik/index.html",
    ),
    language: fact(
      "German-taught; applicants whose first degree was not taught in German must meet the stated German-language requirement",
      "Computer Science",
      "https://www.fu-berlin.de/en/studium/studienangebot/master/informatik/index.html",
    ),
    tuition: fact(
      "No tuition for this consecutive programme. Winter 2026/27 new-enrolment fees and contributions total EUR 376.80.",
      "Fees and dues",
      "https://www.fu-berlin.de/en/studium/studieren/studienorganisation/gebuehren/index.html",
      policyReviewBy,
    ),
    application: unknown(
      "Availability and admission caps are determined each semester. Use the live programme and deadline pages for the exact intake before applying.",
      "Deadlines for applying, registering and enrolling",
      "https://www.fu-berlin.de/en/studium/bewerbung/bewerbungsfristen/index.html",
    ),
    applicationFee: unknown(
      "The reviewed programme and deadline pages do not state a separate application fee. Confirm any processing charge in the live application route.",
      "Computer Science",
      "https://www.fu-berlin.de/en/studium/studienangebot/master/informatik/index.html",
    ),
    depositAndRefund: unknown(
      "No programme deposit or programme-specific refund rule is stated on the reviewed page.",
      "Computer Science",
      "https://www.fu-berlin.de/en/studium/studienangebot/master/informatik/index.html",
    ),
    entryRequirements: fact(
      "Bachelor's degree in computer science or an equivalent degree covering the computer-science component of FU Berlin's bachelor's programme",
      "Computer Science",
      "https://www.fu-berlin.de/en/studium/studienangebot/master/informatik/index.html",
    ),
    scholarships: unknown(
      "No programme-specific scholarship value is published on the reviewed Computer Science page.",
      "Computer Science",
      "https://www.fu-berlin.de/en/studium/studienangebot/master/informatik/index.html",
    ),
    specialisations: [
      "Theoretical computer science",
      "Practical computer science",
      "Technical computer science",
      "Applied computer science",
    ],
  },
  {
    universityName: "University of Sheffield",
    country: "UK",
    programmeName: "MSc Computer Science",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: fact(
      "1 year full-time from September 2026, with two taught semesters followed by a 60-credit dissertation project",
      "Computer Science MSc | 2026",
      "https://sheffield.ac.uk/postgraduate/taught/courses/2026/computer-science-msc",
      programmeReviewBy,
      { effectiveAt: "2026-27 academic year" },
    ),
    language: fact(
      "IELTS 6.5 overall with at least 6.0 in each component, or a listed University equivalent",
      "Computer Science MSc | 2026",
      "https://sheffield.ac.uk/postgraduate/taught/courses/2026/computer-science-msc",
      policyReviewBy,
      { effectiveAt: "2026 entry" },
    ),
    tuition: fact(
      "GBP 32,905 for overseas students for 2026-27. The fixed-fee guarantee applies to the advertised mode, but additional compulsory costs may sit outside tuition.",
      "Computer Science MSc | 2026",
      "https://sheffield.ac.uk/postgraduate/taught/courses/2026/computer-science-msc#feesfunding",
      policyReviewBy,
      { effectiveAt: "2026-27 academic year" },
    ),
    application: unknown(
      "Applications are open for September 2026, but the programme page does not publish a final international deadline and warns that places may close early. Check availability before paying for documents or tests.",
      "Computer Science MSc | 2026",
      "https://sheffield.ac.uk/postgraduate/taught/courses/2026/computer-science-msc#apply",
      { effectiveAt: "2026 entry" },
    ),
    applicationFee: unknown(
      "The programme page does not state an application assessment fee. Confirm the live postgraduate application route before submitting.",
      "How to apply for postgraduate taught study",
      "https://sheffield.ac.uk/postgraduate/taught/apply/applying",
    ),
    depositAndRefund: unknown(
      "The programme page does not publish an international tuition deposit or its refund terms. Use the conditions in the official offer before paying.",
      "Computer Science MSc | 2026",
      "https://sheffield.ac.uk/postgraduate/taught/courses/2026/computer-science-msc",
    ),
    entryRequirements: fact(
      "Minimum UK 2:1 equivalent in a non-computing subject, evidence of mathematical principles, and no prior coding requirement; computing graduates are directed to other MSc routes",
      "Computer Science MSc | 2026",
      "https://sheffield.ac.uk/postgraduate/taught/courses/2026/computer-science-msc#entry-req",
      programmeReviewBy,
      { notes: "International qualification equivalence remains applicant-specific." },
    ),
    scholarships: fact(
      "Eligible overseas fee-paying students joining in September 2026 automatically receive a GBP 3,000 tuition-fee discount; eligibility conditions apply.",
      "Computer Science MSc | 2026",
      "https://sheffield.ac.uk/postgraduate/taught/courses/2026/computer-science-msc#extrainfo",
      policyReviewBy,
      { effectiveAt: "September 2026 entry" },
    ),
    specialisations: [
      "Programming and algorithms",
      "Software engineering",
      "Cybersecurity",
      "Artificial intelligence",
    ],
  },
  {
    universityName: "University of Glasgow",
    country: "UK",
    programmeName: "MSc Computing Science",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: fact(
      "12 months full-time from September, combining core computing courses, one elective, six optional courses and an MSc project",
      "Computing Science MSc/PgDip/PgCert",
      "https://www.gla.ac.uk/postgraduate/taught/computingscience/#programme-structure",
      programmeReviewBy,
      { effectiveAt: "September 2026 entry" },
    ),
    language: fact(
      "IELTS 6.5 overall, with either Writing 6.5 and no subtest below 6.0, or Writing 6.0 and all other subtests at 6.5",
      "Computing Science MSc/PgDip/PgCert",
      "https://www.gla.ac.uk/postgraduate/taught/computingscience/#entry-requirements",
      policyReviewBy,
      { effectiveAt: "2026 entry" },
    ),
    tuition: fact(
      "GBP 34,470 full-time for international and EU students in 2026-27",
      "Computing Science MSc/PgDip/PgCert",
      "https://www.gla.ac.uk/postgraduate/taught/computingscience/#fees-funding",
      policyReviewBy,
      { effectiveAt: "2026-27 academic year" },
    ),
    application: fact(
      "The published deadline for international and EU applicants is 24 August 2026. The online application and required documents must be complete.",
      "Computing Science MSc/PgDip/PgCert",
      "https://www.gla.ac.uk/postgraduate/taught/computingscience/#application-deadlines",
      policyReviewBy,
      { effectiveAt: "2026-08-24" },
    ),
    applicationFee: unknown(
      "The reviewed programme page does not state an application fee. Confirm the live application portal before submission.",
      "Computing Science MSc/PgDip/PgCert",
      "https://www.gla.ac.uk/postgraduate/taught/computingscience/#how-to-apply",
    ),
    depositAndRefund: fact(
      "International and EU offer-holders pay a GBP 2,000 deposit. Published refund grounds are limited and a 25% administration fee can apply; personal financial constraints or an unsuccessful scholarship are not refund grounds.",
      "Computing Science MSc/PgDip/PgCert",
      "https://www.gla.ac.uk/postgraduate/taught/computingscience/#fees-funding",
      policyReviewBy,
      { notes: "Read the University's full deposit terms before payment." },
    ),
    entryRequirements: fact(
      "UK 2:1 equivalent in a degree with Computing as a major subject and at least 50% of credit-bearing modules in Computing at an average passing grade",
      "Computing Science MSc/PgDip/PgCert",
      "https://www.gla.ac.uk/postgraduate/taught/computingscience/#entry-requirements",
    ),
    scholarships: fact(
      "The programme page lists GREAT Scholarships 2026 for Bangladesh: GBP 10,000 toward eligible one-year postgraduate study. Award eligibility and availability must be checked on the live call.",
      "Computing Science MSc/PgDip/PgCert",
      "https://www.gla.ac.uk/postgraduate/taught/computingscience/#fees-funding",
      policyReviewBy,
      { effectiveAt: "2026-27 academic year" },
    ),
    specialisations: [
      "Data science and systems",
      "Cybersecurity",
      "Machine learning and deep learning",
      "Human-computer interaction",
    ],
  },
  {
    universityName: "University of Manchester",
    country: "UK",
    programmeName: "MSc Advanced Computer Science",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: fact(
      "12 months full-time. Students choose four paired themes and complete a 60-credit master's project; the project is the only compulsory unit.",
      "MSc Advanced Computer Science (2026 entry)",
      "https://www.manchester.ac.uk/study/masters/courses/list/21573/msc-advanced-computer-science/",
      programmeReviewBy,
      { effectiveAt: "2026 entry" },
    ),
    language: fact(
      "IELTS 7.0 overall with no sub-test below 6.5; the page also lists TOEFL iBT and PTE alternatives",
      "MSc Advanced Computer Science (2026 entry)",
      "https://www.manchester.ac.uk/study/masters/courses/list/21573/msc-advanced-computer-science/#entry-requirements",
      policyReviewBy,
      { effectiveAt: "2026 entry" },
    ),
    tuition: fact(
      "GBP 39,400 for international and EU students for the 2026 full-time MSc; the quoted fee includes tuition, administration and computational costs",
      "MSc Advanced Computer Science (2026 entry)",
      "https://www.manchester.ac.uk/study/masters/courses/list/21573/msc-advanced-computer-science/#fees-and-funding",
      policyReviewBy,
      { effectiveAt: "2026 entry" },
    ),
    application: unknown(
      "All four published 2026 selection stages ended by 22 May 2026. Later applications are considered only if places remain, and conditions for existing offers must be met by 31 July 2026.",
      "MSc Advanced Computer Science (2026 entry)",
      "https://www.manchester.ac.uk/study/masters/courses/list/21573/msc-advanced-computer-science/#staged-admissions",
      { effectiveAt: "2026 entry", notes: "Live course availability can close before a later application is reviewed." },
    ),
    applicationFee: unknown(
      "The programme page does not state an application fee. Confirm the live postgraduate application route before submitting.",
      "MSc Advanced Computer Science (2026 entry)",
      "https://www.manchester.ac.uk/study/masters/courses/list/21573/msc-advanced-computer-science/#application-and-selection",
    ),
    depositAndRefund: fact(
      "Self-funded international applicants normally pay a GBP 2,500 tuition deposit before CAS issuance; some applicants may be asked for more. The programme page says this deposit is refunded only if immigration permission is refused.",
      "MSc Advanced Computer Science (2026 entry)",
      "https://www.manchester.ac.uk/study/masters/courses/list/21573/msc-advanced-computer-science/#application-and-selection",
      policyReviewBy,
    ),
    entryRequirements: fact(
      "Successful applicants typically hold a First-class UK equivalent in Computer Science with at least 50% Computer Science content and strong programming/software-development preparation",
      "MSc Advanced Computer Science (2026 entry)",
      "https://www.manchester.ac.uk/study/masters/courses/list/21573/msc-advanced-computer-science/#entry-requirements",
      programmeReviewBy,
      { notes: "The department uses selective staged admissions and evaluates the full academic history." },
    ),
    scholarships: unknown(
      "Manchester links to international master's scholarships but publishes no programme-specific guaranteed award on this course page. Check each live award separately.",
      "Master's scholarships for international students",
      "https://www.manchester.ac.uk/study/international/finance-and-scholarships/funding/",
    ),
    specialisations: [
      "Artificial intelligence",
      "Data engineering",
      "Software engineering",
      "Cybersecurity and systems",
    ],
  },
  {
    universityName: "University of Southampton",
    country: "UK",
    programmeName: "MSc Computer Science",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: fact(
      "1 year full-time from September 2026: two taught semesters followed by a research project and dissertation, with options across several Computer Science pathways",
      "Computer Science (MSc)",
      "https://www.southampton.ac.uk/courses/computer-science-masters-msc#structure",
      programmeReviewBy,
      { effectiveAt: "September 2026 entry" },
    ),
    language: fact(
      "IELTS 6.5 overall with at least 6.0 in reading, writing, speaking and listening",
      "Computer Science (MSc)",
      "https://www.southampton.ac.uk/courses/computer-science-masters-msc#entry",
      policyReviewBy,
      { effectiveAt: "2026 entry" },
    ),
    tuition: fact(
      "GBP 35,000 for EU and international students for one year; accommodation and living costs are excluded",
      "Computer Science (MSc)",
      "https://www.southampton.ac.uk/courses/computer-science-masters-msc#funding",
      policyReviewBy,
      { effectiveAt: "2026 entry" },
    ),
    application: fact(
      "International application deadline: 19 August 2026 at midday UK time. The course may close earlier if places fill.",
      "Computer Science (MSc)",
      "https://www.southampton.ac.uk/courses/computer-science-masters-msc#apply",
      policyReviewBy,
      { effectiveAt: "2026-08-19" },
    ),
    applicationFee: fact(
      "No application assessment fee for postgraduate courses starting in 2026",
      "Computer Science (MSc)",
      "https://www.southampton.ac.uk/courses/computer-science-masters-msc#apply",
      policyReviewBy,
      { effectiveAt: "2026 entry" },
    ),
    depositAndRefund: fact(
      "International full-time students pay a GBP 2,000 tuition deposit. Exemptions and refund conditions are governed by the University's overseas-fee terms linked from the programme page.",
      "Computer Science (MSc)",
      "https://www.southampton.ac.uk/courses/computer-science-masters-msc#funding",
      policyReviewBy,
      { notes: "Read the linked overseas-student deposit terms before payment." },
    ),
    entryRequirements: fact(
      "UK 2:1 equivalent in a listed computing-related subject, plus at least 65% in two programming modules, one advanced mathematics module, and one data-structures or algorithms module",
      "Computer Science (MSc)",
      "https://www.southampton.ac.uk/courses/computer-science-masters-msc#entry",
      programmeReviewBy,
      { notes: "International qualification equivalence remains applicant-specific." },
    ),
    scholarships: fact(
      "The Electronics and Computer Science Global Scholarship offers 12 awards of GBP 5,000 for eligible international ECS undergraduate or postgraduate master's applicants.",
      "Computer Science (MSc)",
      "https://www.southampton.ac.uk/courses/computer-science-masters-msc#funding",
      policyReviewBy,
      { effectiveAt: "2026 entry" },
    ),
    specialisations: [
      "Artificial intelligence",
      "Cybersecurity",
      "Data science",
      "Software engineering",
    ],
  },
  {
    universityName: "University of Toronto",
    country: "Canada",
    programmeName: "MSc in Applied Computing",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: fact(
      "16 months full-time: eight months of technical and professional coursework followed by an eight-month applied research internship in industry",
      "MScAC application process",
      "https://mscac.utoronto.ca/apply/",
      programmeReviewBy,
      { effectiveAt: "September 2026 entry" },
    ),
    language: fact(
      "Applicants whose admitting degree was not taught and examined uniformly in English must submit an accepted English-language test meeting School of Graduate Studies requirements",
      "MScAC application process",
      "https://mscac.utoronto.ca/apply/#englang",
      policyReviewBy,
      { notes: "Check the linked graduate-school table for the current score required for the test you plan to use." },
    ),
    tuition: fact(
      "Approximately CAD 90,050 total tuition and fees for international students entering in September 2026, including a CAD 2,200 mandatory pre-program activities fee; the university marks the estimate as subject to change",
      "MScAC application process",
      "https://mscac.utoronto.ca/apply/#program-fees",
      policyReviewBy,
      { effectiveAt: "September 2026 entry" },
    ),
    application: unknown(
      "Fall 2026 applications are closed; the deadline was 1 December 2025 at 11:59 p.m. ET. The programme says applications usually open in early October and close in early December, so wait for the next dated cycle before applying.",
      "MScAC application process",
      "https://mscac.utoronto.ca/apply/",
      { effectiveAt: "2026 entry" },
    ),
    applicationFee: unknown(
      "A non-refundable School of Graduate Studies application fee is required, but the MScAC page does not publish its current amount. Confirm the amount in the official application system before submission.",
      "MScAC application process",
      "https://mscac.utoronto.ca/apply/",
    ),
    depositAndRefund: unknown(
      "The reviewed MScAC page does not publish a programme deposit or refund rule. Use only the payment terms in the official offer and Student Accounts notices.",
      "MScAC application process",
      "https://mscac.utoronto.ca/apply/",
    ),
    entryRequirements: fact(
      "An appropriate undergraduate degree with at least a B+ equivalent in the final year, concentration-specific preparation, English evidence where required, transcripts, a resume, programme responses and three referees; work and research experience are preferred but not required",
      "MScAC application process",
      "https://mscac.utoronto.ca/apply/#entry-requirements",
      programmeReviewBy,
      { notes: "International credential equivalence and concentration prerequisites remain applicant-specific." },
    ),
    scholarships: unknown(
      "No guaranteed MScAC scholarship value is published on the reviewed application page. Do not subtract internship earnings or an unconfirmed award from the upfront funding plan.",
      "MScAC application process",
      "https://mscac.utoronto.ca/apply/",
    ),
    specialisations: [
      "Computer science",
      "Artificial intelligence",
      "Data science",
      "Quantum computing",
    ],
  },
  {
    universityName: "University of British Columbia",
    country: "Canada",
    programmeName: "Master of Data Science (Vancouver)",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: fact(
      "Intensive 10-month professional graduate degree at UBC Vancouver with mandatory attendance at classes, labs and events",
      "MDS admissions",
      "https://masterdatascience.ubc.ca/admissions",
      programmeReviewBy,
      { effectiveAt: "September 2026 entry" },
    ),
    language: fact(
      "For MDS Vancouver, applicants whose last degree used another official language of instruction need TOEFL iBT 100 or IELTS Academic 7.0 overall with at least 6.5 in each component, or another accepted route",
      "MDS international students",
      "https://masterdatascience.ubc.ca/admissions/international-students",
      policyReviewBy,
      { notes: "Scores must be recent and submitted by the testing organisation under UBC's stated process." },
    ),
    tuition: fact(
      "CAD 59,767.92 for international students, subject to adjustment, plus mandatory student fees; tuition and student fees are charged in three equal instalments in September, January and May",
      "MDS tuition and financial aid",
      "https://masterdatascience.ubc.ca/admissions/tuition-and-financial-aid",
      policyReviewBy,
      { effectiveAt: "September 2026 entry" },
    ),
    application: unknown(
      "Applications for September 2026 are closed. UBC has not published the next MDS Vancouver deadline on the reviewed page, so use the next dated admissions cycle rather than reusing an old deadline.",
      "How to apply to MDS",
      "https://masterdatascience.ubc.ca/admissions/how-apply",
      { effectiveAt: "2026 entry" },
    ),
    applicationFee: unknown(
      "A separate application and application fee are required for each MDS programme, but the programme page links to UBC's fee service instead of stating a stable amount. Confirm the live charge before submitting.",
      "How to apply to MDS",
      "https://masterdatascience.ubc.ca/admissions/how-apply",
    ),
    depositAndRefund: fact(
      "A CAD 3,000 non-refundable acceptance deposit is required and credited to the first tuition payment",
      "MDS tuition and financial aid",
      "https://masterdatascience.ubc.ca/admissions/tuition-and-financial-aid",
      policyReviewBy,
      { effectiveAt: "September 2026 entry" },
    ),
    entryRequirements: fact(
      "A four-year bachelor's equivalent with at least a B+ average in upper-year work and B+ in prerequisites, including programming, probability or statistics, and calculus or linear algebra; MDS Vancouver also uses a recorded virtual interview",
      "MDS admissions",
      "https://masterdatascience.ubc.ca/admissions",
      programmeReviewBy,
      { notes: "UBC provides country-specific guidance for determining whether a three-year degree is accepted." },
    ),
    scholarships: fact(
      "The MDS International Scholarship offers up to CAD 25,000 annually to one international student in each MDS programme; eligible applicants are considered automatically and the award is not guaranteed",
      "MDS tuition and financial aid",
      "https://masterdatascience.ubc.ca/admissions/tuition-and-financial-aid",
      policyReviewBy,
      { effectiveAt: "September 2026 entry" },
    ),
    specialisations: [
      "Programming for data science",
      "Statistical modelling",
      "Machine learning",
      "Data visualisation and communication",
    ],
  },
  {
    universityName: "University of Waterloo",
    country: "Canada",
    programmeName: "MMath Computer Science",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: fact(
      "24 months full-time with thesis and master's research paper study options; the current admissions page says new admission is available only to the thesis option",
      "Computer Science - Master of Math (MMath)",
      "https://uwaterloo.ca/future-graduate-students/programs/by-faculty/math/computer-science-master-math-mmath",
      programmeReviewBy,
    ),
    language: fact(
      "Proof of English-language proficiency is required where applicable; the programme page links to Waterloo's current graduate English requirements and lists programme-specific component expectations",
      "Computer Science - Master of Math (MMath)",
      "https://uwaterloo.ca/future-graduate-students/programs/by-faculty/math/computer-science-master-math-mmath",
      policyReviewBy,
      { notes: "Confirm your test and component scores against the linked live English-requirements table." },
    ),
    tuition: fact(
      "For Winter 2026, the international Graduate Research Master's rate is CAD 7,696 full-time tuition plus CAD 943 incidental fees per term; rates can change by term and a 24-month programme normally spans multiple billable terms",
      "Master's and PhD program tuition Winter 2026 - International",
      "https://uwaterloo.ca/finance/masters-and-phd-program-tuition-winter-2026-international",
      policyReviewBy,
      { effectiveAt: "Winter 2026 term", notes: "This is a per-term rate, not a guaranteed whole-program total." },
    ),
    application: fact(
      "Deadlines are 1 December for the following September, 1 June for the following January, and 1 October for the following May",
      "Computer Science - Master of Math (MMath)",
      "https://uwaterloo.ca/future-graduate-students/programs/by-faculty/math/computer-science-master-math-mmath",
      policyReviewBy,
    ),
    applicationFee: unknown(
      "The programme page does not state the application fee. Confirm the non-refundable charge in Waterloo's live graduate application process before submitting.",
      "Computer Science - Master of Math (MMath)",
      "https://uwaterloo.ca/future-graduate-students/programs/by-faculty/math/computer-science-master-math-mmath",
    ),
    depositAndRefund: unknown(
      "No programme deposit or refund rule is published on the reviewed MMath page. Follow only the financial terms in an official offer and Waterloo fee account.",
      "Computer Science - Master of Math (MMath)",
      "https://uwaterloo.ca/future-graduate-students/programs/by-faculty/math/computer-science-master-math-mmath",
    ),
    entryRequirements: fact(
      "An honours bachelor's degree in computer science or engineering, or equivalent, with at least 78% standing; the application includes a resume, statement of interest, transcripts, three references with at least two academic, and English evidence if applicable",
      "Computer Science - Master of Math (MMath)",
      "https://uwaterloo.ca/future-graduate-students/programs/by-faculty/math/computer-science-master-math-mmath",
      programmeReviewBy,
    ),
    scholarships: fact(
      "The School says full-time MMath students receive funding through teaching assistantships and research studentships, subject to satisfactory progress; the exact offer is applicant-specific",
      "Funding graduate studies",
      "https://cs.uwaterloo.ca/future-graduate-students/funding-graduate-studies",
      policyReviewBy,
    ),
    specialisations: [
      "Algorithms and complexity",
      "Artificial intelligence",
      "Systems and networking",
      "Software engineering",
    ],
  },
  {
    universityName: "Memorial University of Newfoundland",
    country: "Canada",
    programmeName: "MSc Computer Science",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: fact(
      "Master of Science with a research-oriented thesis route or an all-course route",
      "Computer Science graduate programme",
      "https://www.mun.ca/become/graduate/programs-and-courses/computer-science/",
      programmeReviewBy,
    ),
    language: unknown(
      "Memorial requires applicants to meet its graduate English-proficiency policy, but the Computer Science programme page does not publish a programme-specific test table. Check the current graduate admissions policy for your qualification and test.",
      "Computer Science graduate programme",
      "https://www.mun.ca/become/graduate/programs-and-courses/computer-science/",
    ),
    tuition: fact(
      "The published international MSc Computer Science total is CAD 15,600, normally paid over the programme's payment plan, before required student and ancillary fees; the university marks all figures as subject to change",
      "Graduate tuition and fees",
      "https://www.mun.ca/become/graduate/tuition-fees-and-funding/",
      policyReviewBy,
    ),
    application: fact(
      "Target deadlines: 1 December for Fall and 1 April for Winter for both MSc routes. Course-route applications received by 15 March for Fall or 15 July for Winter can still be considered with fewer seats.",
      "Computer Science information for applicants",
      "https://www.mun.ca/computerscience/graduate-students/info-for-applicants/",
      policyReviewBy,
    ),
    applicationFee: unknown(
      "The Computer Science programme page does not state the current graduate application fee. Confirm the charge and refund status in Memorial's official application route before submitting.",
      "Computer Science graduate programme",
      "https://www.mun.ca/become/graduate/programs-and-courses/computer-science/",
    ),
    depositAndRefund: unknown(
      "No programme deposit or refund rule is published on the reviewed Computer Science page. Use the terms in the official admission and fee notices.",
      "Computer Science graduate programme",
      "https://www.mun.ca/become/graduate/programs-and-courses/computer-science/",
    ),
    entryRequirements: fact(
      "A bachelor's degree majoring in Computer Science or Computer Engineering with at least a 75% overall average; international applicants are strongly encouraged to submit a valid GRE score",
      "Computer Science graduate programme",
      "https://www.mun.ca/become/graduate/programs-and-courses/computer-science/",
      programmeReviewBy,
    ),
    scholarships: fact(
      "The published funding level for the MSc thesis route is CAD 20,000; funding conditions and the individual offer must be confirmed, and the course route is not represented as funded",
      "Computer Science graduate programme",
      "https://www.mun.ca/become/graduate/programs-and-courses/computer-science/",
      policyReviewBy,
    ),
    specialisations: [
      "Artificial intelligence and machine learning",
      "Algorithms and theory",
      "Data management",
      "Software systems",
    ],
  },
  {
    universityName: "Monash University",
    country: "Australia",
    programmeName: "Master of Information Technology",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: australiaFact(
      "1.5 or 2 years full-time depending on prior study, with February, July and November starts; the course is accredited by the Australian Computer Society",
      "Master of Information Technology",
      "https://www.monash.edu/study/courses/find-a-course/information-technology-c6001?international=true",
      australiaProgrammeReviewBy,
      { effectiveAt: "Current course structure checked for 2026 planning" },
    ),
    language: australiaUnknown(
      "The course page requires applicants to meet Monash's English-language rules but does not publish a programme-specific score. Check the linked qualification and test rules for the intake you will use.",
      "Master of Information Technology",
      "https://www.monash.edu/study/courses/find-a-course/information-technology-c6001?international=true",
    ),
    tuition: australiaFact(
      "AUD 55,500 for one standard year of full-time international study in 2026; the amount is an annual fee rather than a guaranteed whole-program total",
      "Master of Information Technology",
      "https://www.monash.edu/study/courses/find-a-course/information-technology-c6001?international=true",
      australiaPolicyReviewBy,
      {
        effectiveAt: "2026 fee schedule",
        notes: "Duration and future-year fee changes affect the eventual programme total.",
      },
    ),
    application: australiaUnknown(
      "The course lists February, July and November starts but no single final international deadline. Confirm the live closing date and place availability before preparing a submission.",
      "Master of Information Technology",
      "https://www.monash.edu/study/courses/find-a-course/information-technology-c6001?international=true",
    ),
    applicationFee: australiaUnknown(
      "The reviewed course page does not state a separate application fee. Confirm the live application route before submitting.",
      "Master of Information Technology",
      "https://www.monash.edu/study/courses/find-a-course/information-technology-c6001?international=true",
    ),
    depositAndRefund: australiaUnknown(
      "The reviewed course page does not publish a programme deposit or refund rule. Use only the payment and refund terms in the official offer and fee notices.",
      "Master of Information Technology",
      "https://www.monash.edu/study/courses/find-a-course/information-technology-c6001?international=true",
    ),
    entryRequirements: australiaFact(
      "The 2-year route accepts a recognised bachelor's degree in any discipline with at least a 60% average. The 1.5-year route requires a cognate IT degree or major, at least 60%, and prior study in Java and Python, algorithms, computer architecture, operating systems and networks, and databases.",
      "Master of Information Technology",
      "https://www.monash.edu/study/courses/find-a-course/information-technology-c6001?international=true",
      australiaProgrammeReviewBy,
      { notes: "Qualification equivalence and recognition of prior study remain applicant-specific." },
    ),
    scholarships: australiaFact(
      "For 2027 entry, eligible new international undergraduate and postgraduate coursework applicants with an offer are automatically considered for a one-off Monash Award of AUD 10,000 or AUD 15,000 across the first two semesters; selection is competitive and an award is not guaranteed.",
      "Monash Awards",
      "https://www.monash.edu/study/fees-scholarships/monash-awards",
      australiaPolicyReviewBy,
      { effectiveAt: "2027 entry" },
    ),
    specialisations: [
      "Advanced IT problem-solving",
      "Complex software systems",
      "IT strategy and digital transformation",
      "Independent or applied research",
    ],
  },
  {
    universityName: "UNSW Sydney",
    country: "Australia",
    programmeName: "Master of Information Technology",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: australiaFact(
      "2 years full-time and 96 units of credit, with Term 1, Term 2 and Term 3 entry and the option to complete up to two specialisations",
      "Master of Information Technology",
      "https://www.unsw.edu.au/study/postgraduate/master-of-information-technology",
    ),
    language: australiaUnknown(
      "The programme page requires applicants to meet UNSW's English-language standard but does not publish the applicable score table on the course page. Check the linked current test and exemption rules.",
      "Master of Information Technology",
      "https://www.unsw.edu.au/study/postgraduate/master-of-information-technology",
    ),
    tuition: australiaFact(
      "The 2026 indicative international first-year full fee is AUD 63,000 and the indicative full fee to complete the degree is AUD 130,500; these estimates can change and exclude living costs",
      "Master of Information Technology",
      "https://www.unsw.edu.au/study/postgraduate/master-of-information-technology#fees",
      australiaPolicyReviewBy,
      {
        effectiveAt: "2026 fee schedule",
        notes: "Treat the completion figure as indicative, not a locked tuition quote.",
      },
    ),
    application: australiaUnknown(
      "At the time checked, new overseas commencement applications for 2026 were closed because programmes were at capacity, while all 2027 intakes were open. The course page does not state a final 2027 deadline, so recheck availability before applying.",
      "Master of Information Technology",
      "https://www.unsw.edu.au/study/postgraduate/master-of-information-technology#apply",
      { effectiveAt: "2026-27 intake status" },
    ),
    applicationFee: australiaUnknown(
      "The reviewed programme page does not state a current application fee. Confirm any non-refundable charge in the official application route before submitting.",
      "Master of Information Technology",
      "https://www.unsw.edu.au/study/postgraduate/master-of-information-technology",
    ),
    depositAndRefund: australiaUnknown(
      "The reviewed programme page does not publish an acceptance deposit or its refund rules. Follow only the terms in the official offer and UNSW fee notices.",
      "Master of Information Technology",
      "https://www.unsw.edu.au/study/postgraduate/master-of-information-technology",
    ),
    entryRequirements: australiaFact(
      "A cognate three-year bachelor's degree or a non-cognate three-year bachelor's degree with at least a 65% average can qualify. Non-cognate applicants enter through a packaged Graduate Certificate/Master pathway and must pass 18 units of credit before articulating to the master's.",
      "Master of Information Technology",
      "https://www.unsw.edu.au/study/postgraduate/master-of-information-technology#entry-requirements",
      australiaProgrammeReviewBy,
      { notes: "UNSW assesses qualification relevance and equivalence during admission." },
    ),
    scholarships: australiaFact(
      "For Term 1 2027, the International Scientia Coursework Scholarship offers either full tuition or AUD 20,000 per year for the minimum programme duration. It requires an eligible offer and application by 30 October 2026 AEST and is competitive, not guaranteed.",
      "International Scholarships for Term 1, 2027",
      "https://www.scholarships.unsw.edu.au/scholarships/id/1988/7272",
      australiaPolicyReviewBy,
      { effectiveAt: "Term 1 2027" },
    ),
    specialisations: [
      "Artificial Intelligence",
      "Database Systems",
      "Cyber Security Engineering",
      "Internetworking",
    ],
  },
  {
    universityName: "University of Queensland",
    country: "Australia",
    programmeName: "Master of Computer Science",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: australiaFact(
      "1 or 1.5 years full-time depending on prior qualifications, with Semester 1 and Semester 2 starts and a flexible course plan that can include an advanced research project",
      "Master of Computer Science",
      "https://study.uq.edu.au/study-options/programs/master-computer-science-5522",
      australiaProgrammeReviewBy,
      { effectiveAt: "2027 course structure" },
    ),
    language: australiaFact(
      "IELTS Academic 6.5 overall with at least 6.0 in reading, writing, speaking and listening, or a listed UQ equivalent",
      "Master of Computer Science",
      "https://study.uq.edu.au/study-options/programs/master-computer-science-5522#entry-requirements",
      australiaPolicyReviewBy,
    ),
    tuition: australiaFact(
      "AUD 60,952 indicative annual international tuition for 16 units in 2026; the total varies with course selection and study load and fees are reviewed each year",
      "Master of Computer Science",
      "https://study.uq.edu.au/study-options/programs/master-computer-science-5522#fees-scholarships",
      australiaPolicyReviewBy,
      { effectiveAt: "2026 fee schedule" },
    ),
    application: australiaFact(
      "International closing dates are 30 November of the previous year for Semester 1 and 31 May of the commencement year for Semester 2; UQ advises applying early for visa processing",
      "Master of Computer Science",
      "https://study.uq.edu.au/study-options/programs/master-computer-science-5522#how-to-apply",
      australiaPolicyReviewBy,
    ),
    applicationFee: australiaUnknown(
      "The reviewed programme page does not state an application fee. Confirm the live international application charge before submitting.",
      "Master of Computer Science",
      "https://study.uq.edu.au/study-options/programs/master-computer-science-5522",
    ),
    depositAndRefund: australiaUnknown(
      "The reviewed programme page does not publish a programme deposit or refund rule. Use only the terms in the official offer and UQ fee notices.",
      "Master of Computer Science",
      "https://study.uq.edu.au/study-options/programs/master-computer-science-5522",
    ),
    entryRequirements: australiaFact(
      "The 1.5-year route requires a computer-science, software-engineering or equivalent bachelor's background with specified discipline content; the 1-year route requires a relevant honours degree. Both routes require a UQ-equivalent GPA of 5.0 on a 7-point scale.",
      "Master of Computer Science",
      "https://study.uq.edu.au/study-options/programs/master-computer-science-5522#entry-requirements",
      australiaProgrammeReviewBy,
      {
        notes: "The detailed discipline-content list and international GPA conversion remain part of applicant assessment.",
      },
    ),
    scholarships: australiaFact(
      "For 2027 entry, the UQ International Excellence Scholarship provides a 25% tuition reduction each semester for the programme duration. Eligible international coursework applicants are assessed automatically, but the award is competitive and cannot be assumed in the base budget.",
      "UQ International Excellence Scholarship",
      "https://scholarships.uq.edu.au/scholarship/uq-international-excellence-scholarship",
      australiaPolicyReviewBy,
      { effectiveAt: "2027 entry" },
    ),
    specialisations: [
      "Algorithms and Data Structures",
      "Artificial Intelligence",
      "Advanced Topics in Security",
      "Machine Learning",
    ],
  },
  {
    universityName: "Queensland University of Technology",
    country: "Australia",
    programmeName: "Master of Information Technology",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: australiaFact(
      "2 years full-time and 192 credit points, or 1.5 years for eligible prior study or experience, with February and July starts and a 48-credit-point major",
      "Master of Information Technology",
      "https://www.qut.edu.au/courses/master-of-information-technology?international",
    ),
    language: australiaFact(
      "IELTS Academic 6.5 overall with at least 6.0 in listening, reading, writing and speaking; QUT states that accepted tests must be no more than two years old at course commencement",
      "Master of Information Technology",
      "https://www.qut.edu.au/courses/master-of-information-technology?international#requirements",
      australiaPolicyReviewBy,
    ),
    tuition: australiaFact(
      "AUD 45,000 per year for full-time international study at 96 credit points in 2026, before student services and amenities charges",
      "Master of Information Technology",
      "https://www.qut.edu.au/courses/master-of-information-technology?international#fees",
      australiaPolicyReviewBy,
      { effectiveAt: "2026 fee schedule" },
    ),
    application: australiaUnknown(
      "The course lists February and July starts but no single final international deadline. Confirm the live closing date and place availability before applying.",
      "Master of Information Technology",
      "https://www.qut.edu.au/courses/master-of-information-technology?international",
    ),
    applicationFee: australiaUnknown(
      "The reviewed course page does not state a separate application fee. Confirm any current charge in QUT's international application route.",
      "Master of Information Technology",
      "https://www.qut.edu.au/courses/master-of-information-technology?international",
    ),
    depositAndRefund: australiaUnknown(
      "The reviewed course page does not publish an acceptance deposit or refund rule. Use only the payment terms in the official offer and QUT fee notices.",
      "Master of Information Technology",
      "https://www.qut.edu.au/courses/master-of-information-technology?international",
    ),
    entryRequirements: australiaFact(
      "The 2-year route requires a recognised bachelor's degree in any discipline with a QUT-equivalent GPA of 4.0 on 7. The 1.5-year route requires either a recognised IT degree with GPA 4.0, or another degree with GPA 4.0 plus three full-time years of post-degree professional IT experience.",
      "Master of Information Technology",
      "https://www.qut.edu.au/courses/master-of-information-technology?international#requirements",
      australiaProgrammeReviewBy,
      { notes: "QUT automatically assesses applicants for the shorter route when eligible." },
    ),
    scholarships: australiaFact(
      "QUT's International Merit Scholarship can cover 25% of tuition for the full programme for eligible courses and applicants, subject to entry and ongoing academic conditions; eligibility must be confirmed and the reduction is not guaranteed.",
      "International scholarship opportunities",
      "https://www.qut.edu.au/study/international/scholarship-opportunities",
      australiaPolicyReviewBy,
    ),
    specialisations: [
      "Computer Science",
      "Data Science",
      "Process Analytics and Automation",
      "Software Development",
    ],
  },
  {
    universityName: "Arizona State University",
    country: "USA",
    programmeName: "MS Computer Science",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: usaFact(
      "30 credit hours on the Tempe campus, completed through a thesis, applied project or course-based route; ASU identifies the programme as eligible for the STEM-OPT extension",
      "Computer Science, MS",
      "https://degrees.apps.asu.edu/masters-phd/major/ASU00/ESCOMSCMS/computer-science-ms/v2?init=false&nopassive=true",
    ),
    language: usaFact(
      "IELTS 6.5, Duolingo 105, or TOEFL iBT 80 for tests taken before 21 January 2026; the programme page also publishes ASU's new 1-6 TOEFL scale requirement of 4",
      "Computer Science, MS",
      "https://degrees.apps.asu.edu/masters-phd/major/ASU00/ESCOMSCMS/computer-science-ms/v2?init=false&nopassive=true",
      usaPolicyReviewBy,
    ),
    tuition: usaFact(
      "USD 29,196 nonresident graduate base tuition for 2026-27 at 9 credits per semester, plus published university fees and any programme-specific or differential tuition; use ASU's estimator for the applicant-specific total",
      "Graduate student tuition",
      "https://admission.asu.edu/cost-aid/graduate",
      usaPolicyReviewBy,
      { effectiveAt: "2026-27 academic year" },
    ),
    application: usaFact(
      "The live degree page currently lists 1 August 2026 as the next application deadline. Because the displayed intake changes dynamically, re-check the intended term before submitting.",
      "Computer Science, MS",
      "https://degrees.apps.asu.edu/masters-phd/major/ASU00/ESCOMSCMS/computer-science-ms/v2?init=false&nopassive=true",
      usaPolicyReviewBy,
    ),
    applicationFee: usaFact(
      "USD 120 nonrefundable graduate application fee for international applicants studying in the US on a nonimmigrant visa; ASU lists USD 75 for international online students studying outside the US",
      "Graduate student admission",
      "https://admission.asu.edu/apply/graduate/admission",
      usaPolicyReviewBy,
    ),
    depositAndRefund: usaFact(
      "USD 250 graduate enrollment deposit: USD 150 is credited to the first-semester bill and USD 100 supports services. ASU says partial refunds depend on cancelling through the official process before the applicable deadline.",
      "Enrollment deposit",
      "https://admission.asu.edu/deposit",
      usaPolicyReviewBy,
    ),
    entryRequirements: usaFact(
      "A CS, software-engineering, STEM or related degree; at least 3.25/4.00 across the final 60 bachelor's hours or an applicable master's degree; two semesters of calculus, with discrete mathematics recommended",
      "Computer Science, MS",
      "https://degrees.apps.asu.edu/masters-phd/major/ASU00/ESCOMSCMS/computer-science-ms/v2?init=false&nopassive=true",
    ),
    scholarships: usaUnknown(
      "The reviewed MS Computer Science page does not promise a programme scholarship. Do not apply ASU's undergraduate New American University award to a graduate budget; check the live graduate funding search and offer letter instead.",
      "Computer Science, MS",
      "https://degrees.apps.asu.edu/masters-phd/major/ASU00/ESCOMSCMS/computer-science-ms/v2?init=false&nopassive=true",
    ),
    specialisations: [
      "Artificial intelligence and machine learning",
      "Big data and data mining",
      "Cybersecurity and cryptography",
      "Systems and networking",
    ],
  },
  {
    universityName: "University of Illinois Chicago",
    country: "USA",
    programmeName: "MS in Computer Science",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: usaFact(
      "36 semester hours through a thesis, project or coursework-only route; the catalogue requires at least 28 coursework hours with a thesis, 32 with a project or all 36 as coursework",
      "MS in Computer Science",
      "https://catalog.uic.edu/gcat/colleges-schools/engineering/cs/ms/",
    ),
    language: usaFact(
      "IELTS Academic 6.5 overall with every section at least 6.0, or TOEFL iBT 80 with published section minimums for tests before 21 January 2026; UIC also lists requirements for the new TOEFL scale and PTE Academic",
      "MS admissions",
      "https://cs.uic.edu/graduate/admissions/ms/",
      usaPolicyReviewBy,
    ),
    tuition: usaFact(
      "USD 38,478 estimated tuition and fees for the 2026-27 academic year, based on 12 credits per semester for international MS Computer Science students; actual charges depend on registration and UIC rates",
      "Estimated expenses",
      "https://ois.uic.edu/immigration/estimated-expenses/",
      usaPolicyReviewBy,
      { effectiveAt: "2026-27 academic year" },
    ),
    application: usaFact(
      "Fall international applications: 15 January recommended and 1 April final. Spring international deadline: 15 July. Reviews are rolling until places are filled.",
      "MS admissions",
      "https://cs.uic.edu/graduate/admissions/ms/",
      usaPolicyReviewBy,
    ),
    applicationFee: usaFact(
      "USD 80 nonrefundable graduate application fee for Fall 2026 onward, plus a USD 100 international credential-evaluation fee. Event-based waivers may remove only the application fee when their published conditions are met.",
      "International graduate requirements",
      "https://admissions.uic.edu/graduate-professional/requirements-deadlines/international-requirements",
      usaPolicyReviewBy,
    ),
    depositAndRefund: usaFact(
      "USD 300 nonrefundable intent-to-enroll deposit for master's students; it is credited to the student account after enrollment and forfeited if the student does not enroll",
      "Admitted graduate students",
      "https://cs.uic.edu/graduate/admitted-students/",
      usaPolicyReviewBy,
    ),
    entryRequirements: usaFact(
      "A bachelor's in computer science, computer engineering or a closely related field; at least 3.0/4.0 overall or 3.5 across the final 60 semester hours. International MS applicants normally need GRE 300 combined with verbal 140 unless they are UIC graduates.",
      "MS admissions",
      "https://cs.uic.edu/graduate/admissions/ms/",
    ),
    scholarships: usaFact(
      "All CS graduate applicants are considered for competitive fellowships, assistantships, and tuition or fee waivers without a separate application. Only selected applicants are contacted, so no award should be included in the base budget.",
      "Graduate admissions FAQ",
      "https://cs.uic.edu/graduate/admissions/faq/",
      usaPolicyReviewBy,
    ),
    specialisations: [
      "Artificial intelligence",
      "Computer systems",
      "Data science",
      "Software engineering",
    ],
  },
  {
    universityName: "University of Texas at Arlington",
    country: "USA",
    programmeName: "MS in Computer Science",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: usaFact(
      "A 30-credit thesis route, a selective 30-credit non-thesis route for applicants with a strong CS background, or a 36-credit non-thesis route that can accommodate other STEM backgrounds",
      "Computer Science MS",
      "https://www.uta.edu/academics/programs/computer-science-ms",
    ),
    language: usaFact(
      "IELTS 6.5, Duolingo 100, or TOEFL iBT 79 with published section minimums for the former scale; UTA also publishes a requirement of 4 with section minimums on the new TOEFL scale",
      "International graduate application",
      "https://www.uta.edu/admissions/apply/international-graduate",
      usaPolicyReviewBy,
    ),
    tuition: usaFact(
      "USD 23,486 planning estimate for 2026-27 nonresident graduate tuition and fees across fall and spring; UTA warns that actual charges vary and directs students to its tuition estimator",
      "Average cost",
      "https://www.uta.edu/administration/fao/average-cost",
      usaPolicyReviewBy,
      { effectiveAt: "2026-27 academic year" },
    ),
    application: usaFact(
      "University priority dates for international master's applicants are 15 March for fall, 15 August for spring and 15 February for summer; a programme may impose an earlier deadline",
      "International graduate application",
      "https://www.uta.edu/admissions/apply/international-graduate",
      usaPolicyReviewBy,
    ),
    applicationFee: usaUnknown(
      "UTA states that the graduate application fee is nonrefundable but the reviewed programme page does not publish one stable base amount. International coursework also requires a nonrefundable USD 90 evaluation charge; confirm the portal total before paying.",
      "Graduate admission regulations",
      "https://catalog.uta.edu/academicregulations/admissions/graduate/",
    ),
    depositAndRefund: usaUnknown(
      "The reviewed programme and international application pages do not publish a programme enrollment deposit or refund rule. Follow only the official admission offer and student-account notices.",
      "International graduate application",
      "https://www.uta.edu/admissions/apply/international-graduate",
    ),
    entryRequirements: usaFact(
      "Admission is competitive and considers GPA, computer-science preparation, English, GRE, institution and work experience. The selective 30-credit non-thesis route states a CS or computer-related degree, no deficiencies and GRE 305 or higher.",
      "Computer Science MS",
      "https://www.uta.edu/academics/programs/computer-science-ms",
    ),
    scholarships: usaUnknown(
      "No guaranteed MS Computer Science scholarship amount is published on the reviewed programme page. Assistantships and fellowships are competitive; confirm any funding only from a written award.",
      "Computer Science MS",
      "https://www.uta.edu/academics/programs/computer-science-ms",
    ),
    specialisations: [
      "Data analytics",
      "Intelligent systems",
      "Information and cybersecurity",
      "Software engineering",
    ],
  },
  {
    universityName: "University of Florida",
    country: "USA",
    programmeName: "MS in Computer Science",
    track: "computer-science",
    institutionType: "Public university",
    programmeStructure: usaFact(
      "30 credits through a thesis or non-thesis route; the thesis route includes 6 research credits and the programme permits up to 9 approved transfer credits",
      "Master's program",
      "https://www.cise.ufl.edu/academics/graduate/masters-program/",
    ),
    language: usaFact(
      "CISE requires TOEFL iBT 90 with at least 19 in each section for applicants who must demonstrate English proficiency; consult UF's current policy for exemptions and other accepted tests",
      "CISE graduate program FAQ",
      "https://www.cise.ufl.edu/resources-help/resources-for-students/cise-graduate-program-faq/",
      usaPolicyReviewBy,
    ),
    tuition: usaFact(
      "USD 34,780 estimated 2026-27 out-of-state graduate tuition and fees. This is a cost-of-attendance planning figure, not a fixed MS Computer Science programme price.",
      "Graduate cost of attendance",
      "https://www.sfa.ufl.edu/cost/graduate-costs/",
      usaPolicyReviewBy,
      { effectiveAt: "2026-27 academic year" },
    ),
    application: usaFact(
      "Fall MS deadlines: 5 January priority, 1 February international and 31 May domestic. Spring MS deadlines: 1 August international and 30 September domestic.",
      "CISE graduate admissions",
      "https://www.cise.ufl.edu/admissions/graduate/",
      usaPolicyReviewBy,
    ),
    applicationFee: usaFact(
      "USD 30 nonrefundable graduate application fee; the current CISE FAQ states that its graduate programmes do not offer application-fee waivers",
      "Graduate admission",
      "https://gradcatalog.ufl.edu/graduate/admission/",
      usaPolicyReviewBy,
    ),
    depositAndRefund: usaFact(
      "CISE states that its graduate students are not required to pay a tuition deposit",
      "CISE graduate program FAQ",
      "https://www.cise.ufl.edu/resources-help/resources-for-students/cise-graduate-program-faq/",
      usaPolicyReviewBy,
    ),
    entryRequirements: usaFact(
      "A minimum 3.0 GPA is enforced; the application includes a statement of purpose and three recommendations. GRE submission is optional for the current CISE graduate cycle.",
      "CISE graduate admissions",
      "https://www.cise.ufl.edu/admissions/graduate/",
    ),
    scholarships: usaFact(
      "Qualified new out-of-state or international MS Computer Science and Computer Engineering students may receive the Academic Achievement Award of USD 1,500 per semester for three semesters. It is not guaranteed and requires 9 credits per semester.",
      "CISE graduate program FAQ",
      "https://www.cise.ufl.edu/resources-help/resources-for-students/cise-graduate-program-faq/",
      usaPolicyReviewBy,
    ),
    specialisations: [
      "Artificial intelligence",
      "Computer and network security",
      "Database systems",
      "Distributed systems",
    ],
  },
];

export function getUniversityProgrammeResearch(
  universityName: string,
  track: StudyTrackSlug,
) {
  return programmeResearch.find(
    (item) => item.universityName === universityName && item.track === track,
  );
}

export function getGermanyComputerScienceProgrammeResearch() {
  return programmeResearch.filter(
    (item) => item.country === "Germany" && item.track === "computer-science",
  );
}

export function getCountryComputerScienceProgrammeResearch(
  country: UniversityProgrammeResearch["country"],
) {
  return programmeResearch.filter(
    (item) => item.country === country && item.track === "computer-science",
  );
}

export function getProgrammeResearchFacts(research: UniversityProgrammeResearch) {
  return [
    ["Programme", research.programmeStructure],
    ["Language", research.language],
    ["Tuition and fees", research.tuition],
    ["Application window", research.application],
    ["Application fee", research.applicationFee],
    ["Deposit and refund", research.depositAndRefund],
    ["Entry requirements", research.entryRequirements],
    ["Scholarships", research.scholarships],
  ] as const;
}

export function getProgrammeEvidenceSnapshot(
  universityName: string,
  track: StudyTrackSlug,
) {
  const research = getUniversityProgrammeResearch(universityName, track);

  if (!research) return null;

  const facts = getProgrammeResearchFacts(research).map(([, item]) => item);
  const reviewBy = facts
    .map((item) => item.reviewBy)
    .sort((left, right) => left.localeCompare(right))[0];

  return {
    checkedAt: research.programmeStructure.checkedAt,
    programmeName: research.programmeName,
    reviewBy,
    status: "official-programme-evidence" as const,
  };
}

export function getProgrammeSourceCards(
  research: UniversityProgrammeResearch,
): SourceRecord[] {
  const facts = getProgrammeResearchFacts(research).map(([, item]) => item);
  const seen = new Set<string>();
  return facts
    .filter((item) => !seen.has(item.sourceUrl) && seen.add(item.sourceUrl))
    .map((item) => ({
      label: item.sourceTitle,
      url: item.sourceUrl,
      type: "Official",
      note: `Checked ${item.checkedAt}; review by ${item.reviewBy}.`,
      lastVerifiedAt: item.checkedAt,
    }));
}

export function getProgrammeResearchReviewQueue(
  now = new Date(),
  dueSoonDays = 30,
): ProgrammeResearchReviewItem[] {
  const queue = new Map<string, ProgrammeResearchReviewItem>();
  const millisecondsPerDay = 24 * 60 * 60 * 1000;

  for (const research of programmeResearch) {
    for (const [field, fact] of getProgrammeResearchFacts(research)) {
      const dueAt = new Date(`${fact.reviewBy}T23:59:59Z`);
      const daysUntilReview = Math.ceil(
        (dueAt.getTime() - now.getTime()) / millisecondsPerDay,
      );

      if (daysUntilReview > dueSoonDays) continue;

      const status = dueAt.getTime() < now.getTime() ? "overdue" : "due-soon";
      const key = `${research.universityName}:${fact.sourceUrl}:${fact.reviewBy}`;
      const existing = queue.get(key);

      if (existing) {
        existing.fields.push(field);
        continue;
      }

      queue.set(key, {
        checkedAt: fact.checkedAt,
        country: research.country,
        fields: [field],
        programmeName: research.programmeName,
        reviewBy: fact.reviewBy,
        sourceTitle: fact.sourceTitle,
        sourceUrl: fact.sourceUrl,
        status,
        universityName: research.universityName,
      });
    }
  }

  return [...queue.values()].sort((left, right) => {
    if (left.status !== right.status) return left.status === "overdue" ? -1 : 1;
    return left.reviewBy.localeCompare(right.reviewBy) ||
      left.universityName.localeCompare(right.universityName);
  });
}
