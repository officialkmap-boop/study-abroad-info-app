import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  buildSnapshotVersion,
  isValidOfficialSourceResponse,
} from "../lib/source-snapshot.ts";

const manifest = [
  {
    id: "de-residence-act-study-work",
    label: "Residence Act: higher education",
    url: "https://www.gesetze-im-internet.de/englisch_aufenthg/englisch_aufenthg.html",
    keywords: ["higher education", "140 working days", "20 hours", "temporary residence permit"],
  },
  {
    id: "de-dhaka-study-visa",
    label: "Bangladesh study visa",
    url: "https://dhaka.diplo.de/bd-en/service/2685884-2685884",
    keywords: ["study visa", "appointment", "documents", "application"],
  },
  {
    id: "de-daad-scholarships",
    label: "Scholarships & Funding",
    url: "https://www.daad.de/en/studying-in-germany/scholarships/",
    keywords: ["scholarships", "funding", "scholarship database"],
  },
  {
    id: "se-fees-costs",
    label: "Fees & costs",
    url: "https://studyinsweden.se/plan-your-studies/fees-costs/",
    keywords: ["tuition", "living", "scholarship", "budget"],
  },
  {
    id: "se-permits",
    label: "Permits & visas",
    url: "https://studyinsweden.se/moving-to-sweden/permits-visas/",
    keywords: ["residence permit", "tuition", "arrival", "permit"],
  },
  {
    id: "se-look-for-work",
    label: "Look for work after studies",
    url: "https://www.migrationsverket.se/en/you-want-to-extend/study/look-for-work-after-completing-your-studies-in-sweden.html",
    keywords: ["look for work", "completed studies", "one year", "maintenance"],
  },
  {
    id: "jp-mext",
    label: "Japanese Government (MEXT) Scholarship",
    url: "https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/",
    keywords: ["tuition", "airfare", "eligibility", "scholarship"],
  },
  {
    id: "jp-part-time",
    label: "Part-time work",
    url: "https://www.studyinjapan.go.jp/en/work-in-japan/part-time-jobs/",
    keywords: ["28 hours", "permission", "earnings", "part-time"],
  },
  {
    id: "uk-student-visa",
    label: "Student visa: Overview",
    url: "https://www.gov.uk/student-visa/overview",
    keywords: ["CAS", "money", "work", "Graduate"],
  },
  {
    id: "uk-student-visa-money",
    label: "Student visa financial requirement",
    url: "https://www.gov.uk/student-visa/money",
    keywords: ["course fee", "financial requirement", "support yourself", "CAS"],
  },
  {
    id: "uk-graduate-visa",
    label: "Graduate visa",
    url: "https://www.gov.uk/graduate-visa",
    keywords: ["Graduate visa", "2 years", "18 months", "work"],
  },
  {
    id: "uk-chevening-bangladesh",
    label: "Chevening in Bangladesh",
    url: "https://www.chevening.org/scholarship/bangladesh/",
    keywords: ["Chevening", "Bangladesh", "applications"],
  },
  {
    id: "ca-off-campus",
    label: "Work off campus as an international student",
    url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html",
    keywords: ["24 hours", "scheduled breaks", "study permit", "work"],
  },
  {
    id: "ca-study-costs",
    label: "International study costs",
    url: "https://www.educanada.ca/programs-programmes/education_cost-cout_education.aspx/articles/student-guide-what-is-the-cost-of-living-in-canada/?lang=eng",
    keywords: ["tuition", "living costs", "international students", "proof of financial support"],
  },
  {
    id: "ca-international-scholarships",
    label: "Scholarships for international applicants",
    url: "https://www.educanada.ca/scholarships-bourses/non_can/index.aspx?lang=eng",
    keywords: ["scholarships", "international applicants", "study in Canada"],
  },
  {
    id: "ca-on-campus",
    label: "Work on campus as an international student",
    url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-on-campus.html",
    keywords: ["on campus", "SIN", "work", "study permit"],
  },
  {
    id: "ca-pgwp",
    label: "Post-graduation work permit",
    url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation.html",
    keywords: ["PGWP", "work after graduation", "permanent residence", "graduates"],
  },
  {
    id: "au-gs",
    label: "Genuine Student requirement",
    url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500/genuine-student-requirement",
    keywords: ["study", "student visa", "primary reason", "permanent residence"],
  },
  {
    id: "au-living-education-costs",
    label: "Living and education costs",
    url: "https://www.studyaustralia.gov.au/en/life-in-australia/living-and-education-costs.html",
    keywords: ["living costs", "education costs", "financial requirements", "tuition fees"],
  },
  {
    id: "au-scholarships",
    label: "Scholarships",
    url: "https://www.studyaustralia.gov.au/en/plan-your-studies/scholarships",
    keywords: ["scholarships", "Australia Awards", "international students"],
  },
  {
    id: "au-work-restrictions",
    label: "Work restrictions",
    url: "https://immi.homeaffairs.gov.au/visas/working-in-australia/work-rights-and-exploitation/work-restrictions",
    keywords: ["work restrictions", "payslips", "illegal work", "visa"],
  },
  {
    id: "au-graduate-visa",
    label: "Temporary Graduate visa changes",
    url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/temporary-graduate-485/changes",
    keywords: ["Temporary Graduate", "stay", "qualification", "age"],
  },
  {
    id: "us-study-in-the-states",
    label: "Working in the United States",
    url: "https://studyinthestates.dhs.gov/students/working-united-states",
    keywords: ["20 hours", "SEVIS", "authorization", "on-campus"],
  },
  {
    id: "us-finance-your-studies",
    label: "Finance Your U.S. Studies",
    url: "https://educationusa.state.gov/your-5-steps-us-study/finance-your-studies",
    keywords: ["finance your studies", "financial aid", "international students"],
  },
  {
    id: "de-daad-programme-search",
    label: "DAAD International Programmes",
    url: "https://www2.daad.de/deutschland/studienangebote/international-programmes/en/",
    keywords: ["programmes", "course type", "subject groups", "search"],
  },
  {
    id: "ca-educanada-programme-search",
    label: "Find programs and costs for international students in Canada",
    url: "https://www.educanada.ca/programs-programmes/index.aspx?lang=eng",
    keywords: ["programs", "costs", "international students", "search"],
  },
  {
    id: "uk-ucas-course-search",
    label: "UCAS course search",
    url: "https://www.ucas.com/explore/search/courses",
    keywords: ["courses", "search"],
  },
  {
    id: "au-course-search",
    label: "Study Australia course search",
    url: "https://www.studyaustralia.gov.au/en/plan-your-studies/how-to-apply-to-study.html",
    keywords: ["Course Search", "education providers", "fees", "courses"],
  },
  {
    id: "us-educationusa-research-options",
    label: "EducationUSA: Research Your Options",
    url: "https://educationusa.state.gov/your-5-steps-us-study/research-your-options",
    keywords: ["Research Your Options", "college", "university", "priorities"],
  },
  {
    id: "kr-gks",
    label: "Various Scholarship Opportunities",
    url: "https://www.studyinkorea.go.kr/it/why/diverseGovSpprt.do",
    keywords: ["airfare", "tuition", "language training", "monthly allowance"],
  },
  {
    id: "kr-part-time",
    label: "Employment System for Foreigners",
    url: "https://studyinkorea.go.kr/expo/work/aboutForeignerEmploymentSystem.do",
    keywords: ["D-2", "permission", "30 hours", "part-time"],
  },
  {
    id: "cn-study-portal",
    label: "Study in China portal",
    url: "https://apply.studyinchina.edu.cn/",
    keywords: ["Choose Your Program", "Apply and Submit", "universities", "degree program"],
  },
  {
    id: "cn-scholarship",
    label: "Scholarship and study-cost snapshots",
    url: "https://apply.studyinchina.edu.cn/upload/school/4028868465ed63880166378b56930033/20211231111955b26kRNQp.pdf",
    keywords: ["tuition", "scholarship", "accommodation", "insurance"],
  },
];

const requestTimeoutMs = 15000;

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractMeta(html, name) {
  const regex = new RegExp(
    `<meta[^>]+(?:name|property)=["']${name}["'][^>]+content=["']([^"']+)["']`,
    "i",
  );
  const match = html.match(regex);
  return match?.[1]?.trim() ?? "";
}

function extractTitle(html) {
  const match = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  return match?.[1]?.trim() ?? "";
}

function buildSnippet(text, keywords) {
  const lower = text.toLowerCase();
  for (const keyword of keywords) {
    const index = lower.indexOf(keyword.toLowerCase());
    if (index >= 0) {
      const start = Math.max(0, index - 160);
      const end = Math.min(text.length, index + 260);
      return text.slice(start, end);
    }
  }
  return text.slice(0, 420);
}

async function main() {
  const outputDir = path.resolve("data");
  const outputFile = path.join(outputDir, "external-source-snapshots.scraped.json");
  let previousResultsById = new Map();

  try {
    const previousArtifact = JSON.parse(await readFile(outputFile, "utf8"));
    previousResultsById = new Map(
      previousArtifact.results.map((result) => [result.id, result]),
    );
  } catch {
    // The first refresh has no previous snapshot to compare yet.
  }

  const results = [];

  for (const item of manifest) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), requestTimeoutMs);

    try {
      const response = await fetch(item.url, {
        signal: controller.signal,
        headers: {
          "user-agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
          accept: "text/html,application/xhtml+xml",
        },
      });
      const html = await response.text();
      const text = stripHtml(html);
      const title = extractTitle(html);
      const previous = previousResultsById.get(item.id);
      const hasExpectedOfficialContent =
        response.ok &&
        isValidOfficialSourceResponse({ title, text, keywords: item.keywords });
      const status = hasExpectedOfficialContent
        ? "ok"
        : response.ok
          ? "error"
          : `http-${response.status}`;
      const failureMessage = response.ok
        ? "Response did not contain the expected official source content. Manual review required."
        : text;
      const snapshotVersion = buildSnapshotVersion({
        content: hasExpectedOfficialContent ? text : failureMessage,
        previousContentHash: previous?.contentHash,
        reviewedContentHash: previous?.reviewedContentHash,
        status,
      });

      results.push({
        ...item,
        changeState: snapshotVersion.changeState,
        contentHash: snapshotVersion.contentHash,
        previousContentHash: previous?.contentHash ?? null,
        reviewedContentHash: previous?.reviewedContentHash,
        reviewedAt: previous?.reviewedAt,
        status,
        title: hasExpectedOfficialContent ? title : "",
        description:
          hasExpectedOfficialContent
            ? extractMeta(html, "description") || extractMeta(html, "og:description")
            : "",
        snippet: hasExpectedOfficialContent
          ? buildSnippet(text, item.keywords)
          : failureMessage,
      });
    } catch (error) {
      const message =
        error?.name === "AbortError" ? "request timed out" : String(error?.message ?? error);
      const previous = previousResultsById.get(item.id);
      const snapshotVersion = buildSnapshotVersion({
        content: message,
        previousContentHash: previous?.contentHash,
        reviewedContentHash: previous?.reviewedContentHash,
        status: "error",
      });

      results.push({
        ...item,
        changeState: snapshotVersion.changeState,
        contentHash: snapshotVersion.contentHash,
        previousContentHash: previous?.contentHash ?? null,
        reviewedContentHash: previous?.reviewedContentHash,
        reviewedAt: previous?.reviewedAt,
        status: "error",
        title: "",
        description: "",
        snippet: message,
      });
    } finally {
      clearTimeout(timeout);
    }
  }

  await mkdir(outputDir, { recursive: true });
  await writeFile(
    outputFile,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        count: results.length,
        results,
      },
      null,
      2,
    ),
    "utf8",
  );

  console.log(`Wrote ${results.length} source snapshots to ${outputFile}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
