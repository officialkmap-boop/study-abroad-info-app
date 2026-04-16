import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export type ExternalSourceSnapshot = {
  id: string;
  country: string;
  topic: string;
  pageTitle: string;
  url: string;
  sourceType: "Official";
  lastScrapedAt: string;
  whyItMatters: string;
  highlights: string[];
  scrapeStatus?: string;
  scrapedTitle?: string;
  scrapedDescription?: string;
  scrapedSnippet?: string;
  latestScrapeGeneratedAt?: string;
};

const scrapedAt = "April 17, 2026";

type ScrapeArtifact = {
  generatedAt: string;
  count: number;
  results: Array<{
    id: string;
    status: string;
    title: string;
    description: string;
    snippet: string;
  }>;
};

const scrapedSnapshotsPath = path.resolve(
  process.cwd(),
  "data",
  "external-source-snapshots.scraped.json",
);

const seedExternalSourceSnapshots: ExternalSourceSnapshot[] = [
  {
    id: "de-study-work",
    country: "Germany",
    topic: "Study and work rules",
    pageTitle: "Study and work",
    url: "https://www.make-it-in-germany.com/en/study-vocational-training/studies-in-germany/work",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "Germany stays attractive when students want legal part-time work without turning their budget into guesswork.",
    highlights: [
      "Third-country students can work up to 140 full days or 280 half-days a year, or up to 20 hours a week during lecture periods.",
      "Work during semester breaks can be unrestricted, which matters for summer cash flow planning.",
      "Self-employed work needs permission from the foreigners' authority.",
    ],
  },
  {
    id: "de-daad-work",
    country: "Germany",
    topic: "DAAD side jobs and career context",
    pageTitle: "Side jobs",
    url: "https://www.daad.de/en/studying-in-germany/work-career/side-jobs/",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "DAAD is useful for translating the legal rules into the student reality: where jobs exist, what the restrictions mean, and how students actually fill gaps.",
    highlights: [
      "International students can work in roles such as research assistance, cafes, and tutoring.",
      "Students from outside the EU face the 140 full-day or 280 half-day yearly limit unless a special case applies.",
      "Self-employment and freelancing are restricted and need approval.",
    ],
  },
  {
    id: "se-fees-costs",
    country: "Sweden",
    topic: "Fees and monthly living budget",
    pageTitle: "Fees & costs",
    url: "https://studyinsweden.se/plan-your-studies/fees-costs/",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "Sweden is easy to romanticize, but the official budget numbers keep the app honest about total cost.",
    highlights: [
      "Application fee is SEK 900 when applying through Universityadmissions.se.",
      "Average tuition is about SEK 129,000 per academic year, with subject bands that rise for technical and design programs.",
      "The official student budget example lands at SEK 10,656 per month.",
    ],
  },
  {
    id: "se-permits",
    country: "Sweden",
    topic: "Residence permit and application timing",
    pageTitle: "Permits & visas",
    url: "https://studyinsweden.se/moving-to-sweden/permits-visas/",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "Students need to treat permit timing and tuition payment as part of the application, not as paperwork after the offer.",
    highlights: [
      "Students staying over three months need a residence permit before arrival.",
      "You must first be admitted and pay the first tuition instalment before the permit process can move forward.",
      "Stays over one year usually require registration in the Swedish Population Register.",
    ],
  },
  {
    id: "jp-mext",
    country: "Japan",
    topic: "MEXT scholarship structure",
    pageTitle: "Japanese Government (MEXT) Scholarship",
    url: "https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "Japan's flagship scholarship is one of the clearest low-cost pathways for Bangladeshi students who can meet the academic and language filters.",
    highlights: [
      "The program has seven scholarship types, including research, undergraduate, and special training tracks.",
      "Tuition is exempted and round-trip airfare is included in the scholarship package.",
      "Applicants can go through embassy recommendation or university recommendation, depending on the track.",
    ],
  },
  {
    id: "jp-part-time",
    country: "Japan",
    topic: "Part-time work reality",
    pageTitle: "Part-Time Work",
    url: "https://www.studyinjapan.go.jp/en/work-in-japan/part-time-jobs/",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "Japan's student work rules need to sit beside budget planning because part-time income can help, but it cannot carry the whole plan.",
    highlights: [
      "Around 65 percent of privately financed international students work part-time.",
      "The official average monthly earnings are about 81,000 yen, but the site warns students not to rely on this alone.",
      "Students need permission, must keep the work within 28 hours a week, and can be punished or deported for violations.",
    ],
  },
  {
    id: "uk-student-visa",
    country: "United Kingdom",
    topic: "Student visa and post-study route",
    pageTitle: "Student visa: Overview",
    url: "https://www.gov.uk/student-visa/overview",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "The UK is appealing for one-year masters programs, but the visa and post-study details must be visible early in the journey.",
    highlights: [
      "Applicants need a place at a licensed sponsor and enough money to support themselves and pay tuition.",
      "Degree-level students can usually stay up to five years, while Graduate visa length depends on the level and date of application.",
      "The visa page makes clear that some work is allowed, but the exact amount depends on the course and term time.",
    ],
  },
  {
    id: "ca-off-campus",
    country: "Canada",
    topic: "Off-campus work and post-study working path",
    pageTitle: "Work off campus as an international student",
    url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "Canada's work rules are one of the strongest consumer hooks for students who need a realistic part-time path while they study.",
    highlights: [
      "Eligible students can work up to 24 hours a week off campus during regular terms.",
      "Scheduled breaks allow unlimited off-campus work if the student keeps the study-status requirements.",
      "The page warns that working without meeting the rules can force a student to leave Canada.",
    ],
  },
  {
    id: "ca-on-campus",
    country: "Canada",
    topic: "On-campus work",
    pageTitle: "Work on campus as an international student",
    url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-on-campus.html",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "On-campus work is often the cleaner first stop for a new student who wants income without taking a compliance risk.",
    highlights: [
      "There is no hour cap for on-campus work while regular term requirements are met.",
      "Students still need the right permit conditions and a SIN to work lawfully.",
      "The site spells out when work must stop, including leave or switching schools.",
    ],
  },
  {
    id: "au-gs",
    country: "Australia",
    topic: "Genuine Student requirement and work restrictions",
    pageTitle: "Genuine Student requirement",
    url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500/genuine-student-requirement",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "Australia is still a premium destination, but the app should explain that the visa is built around study as the primary purpose.",
    highlights: [
      "The government now uses the Genuine Student requirement for new student visa applications.",
      "The criteria ask applicants to show that studying is the main reason for the visa.",
      "The guidance also recognizes that students may later apply for permanent residence after gaining relevant skills.",
    ],
  },
  {
    id: "au-work-restrictions",
    country: "Australia",
    topic: "Work restrictions and pay rights",
    pageTitle: "Work restrictions",
    url: "https://immi.homeaffairs.gov.au/visas/working-in-australia/work-rights-and-exploitation/work-restrictions",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "Part-time work in Australia is real, but the student still needs a safe, lawful framework before counting on it.",
    highlights: [
      "Visa conditions can limit the type of work, the hours, and the job itself.",
      "The government reminds students that minimum pay rates and payslips apply.",
      "Visitor visas do not allow work, and illegal work is clearly treated as a compliance issue.",
    ],
  },
  {
    id: "us-study-in-the-states",
    country: "United States",
    topic: "Work authorization and risk of illegal work",
    pageTitle: "Working in the United States",
    url: "https://studyinthestates.dhs.gov/students/working-united-states",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "The U.S. needs especially careful framing because legal work is tightly authorized and violations can end a student's record.",
    highlights: [
      "On-campus work is limited to 20 hours a week while school is in session.",
      "Off-campus work usually requires a full academic year plus DSO and USCIS authorization.",
      "Working without permission can terminate the SEVIS record and may force the student to leave immediately.",
    ],
  },
  {
    id: "us-educationusa",
    country: "United States",
    topic: "Finding the right fit instead of chasing rankings",
    pageTitle: "Research Your Options",
    url: "https://educationusa.state.gov/your-5-steps-us-study/research-your-options",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "The U.S. market should be framed as fit-based, not rank-first, because that is the official student-advising message.",
    highlights: [
      "EducationUSA says there is no official ranking system for U.S. colleges and universities.",
      "Students are encouraged to find the school that matches their academic, financial, and personal priorities.",
      "The official advice is to start the search 12 to 18 months before the academic year.",
    ],
  },
  {
    id: "kr-gks",
    country: "South Korea",
    topic: "GKS scholarships",
    pageTitle: "Various Scholarship Opportunities",
    url: "https://www.studyinkorea.go.kr/it/why/diverseGovSpprt.do",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "Korea's scholarship layer is one of the strongest public stories for affordability and structured support.",
    highlights: [
      "The GKS program supports airfare, language training, tuition, and a monthly allowance.",
      "The scholarship is designed to build global talent through a government-invited program.",
      "The official platform frames Korea as a country that systematically supports international students.",
    ],
  },
  {
    id: "kr-part-time",
    country: "South Korea",
    topic: "Part-time work and job-seeking path",
    pageTitle: "Employment System for Foreigners",
    url: "https://studyinkorea.go.kr/expo/work/aboutForeignerEmploymentSystem.do",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "Korea needs a tight compliance note because part-time work is possible, but the rules are language- and status-sensitive.",
    highlights: [
      "Students on D-2 or D-4 visas need permission from the immigration office and some Korean-language proficiency.",
      "Part-time work is limited to 30 hours per week in the general rule set.",
      "The guidance highlights simple-labor style work and warns students to confirm local rules with their university office.",
    ],
  },
  {
    id: "cn-study-portal",
    country: "China",
    topic: "Study in China application portal",
    pageTitle: "Study in China portal",
    url: "https://apply.studyinchina.edu.cn/",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "China's portal matters because students want a straightforward application workflow and visible program search paths.",
    highlights: [
      "The portal is structured around choosing a program, applying, and then receiving results from universities.",
      "The site separates universities, degree programs, and non-degree programs.",
      "Registration and consultation are handled through a controlled official workflow.",
    ],
  },
  {
    id: "cn-scholarship",
    country: "China",
    topic: "Scholarships and study-cost snapshots",
    pageTitle: "Scholarship and study-cost snapshots",
    url: "https://apply.studyinchina.edu.cn/upload/school/4028868465ed63880166378b56930033/20211231111955b26kRNQp.pdf",
    sourceType: "Official",
    lastScrapedAt: scrapedAt,
    whyItMatters:
      "China can be highly value-driven, but students still need concrete fee snapshots instead of vague assumptions.",
    highlights: [
      "The university PDF shows tuition ranges by degree and discipline.",
      "It also notes that full scholarships may cover tuition, accommodation, living allowance, and insurance.",
      "The application fee and fee tables make it easier to budget before applying.",
    ],
  },
];

function readScrapeArtifact(): ScrapeArtifact | null {
  if (!existsSync(scrapedSnapshotsPath)) {
    return null;
  }

  try {
    return JSON.parse(readFileSync(scrapedSnapshotsPath, "utf8")) as ScrapeArtifact;
  } catch {
    return null;
  }
}

function mergeScrapedSnapshotData() {
  const artifact = readScrapeArtifact();
  if (!artifact) {
    return seedExternalSourceSnapshots;
  }

  const scrapedById = new Map(artifact.results.map((result) => [result.id, result]));

  return seedExternalSourceSnapshots.map((snapshot) => {
    const scraped = scrapedById.get(snapshot.id);
    if (!scraped) {
      return snapshot;
    }

    return {
      ...snapshot,
      scrapeStatus: scraped.status,
      scrapedTitle: scraped.title || snapshot.pageTitle,
      scrapedDescription: scraped.description || "",
      scrapedSnippet: scraped.snippet || "",
      latestScrapeGeneratedAt: artifact.generatedAt,
      lastScrapedAt: artifact.generatedAt,
    };
  });
}

export function getExternalSourceSnapshots() {
  return mergeScrapedSnapshotData();
}

export function getExternalSourceScrapeArtifact() {
  return readScrapeArtifact();
}
