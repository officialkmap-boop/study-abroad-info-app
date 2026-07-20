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

const checkedAt = "2026-07-20";
const policyReviewBy = "2026-08-19";
const programmeReviewBy = "2026-09-18";

function fact(
  display: string,
  sourceTitle: string,
  sourceUrl: string,
  reviewBy = programmeReviewBy,
  metadata?: Pick<ProgrammeResearchFact, "effectiveAt" | "notes">,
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
  metadata?: Pick<ProgrammeResearchFact, "effectiveAt" | "notes">,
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
