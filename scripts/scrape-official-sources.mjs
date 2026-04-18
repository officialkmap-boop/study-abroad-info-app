import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const manifest = [
  {
    id: "de-study-work",
    label: "Study and work",
    url: "https://www.make-it-in-germany.com/en/study-vocational-training/studies-in-germany/work",
    keywords: ["work", "student", "hours", "study"],
  },
  {
    id: "de-daad-work",
    label: "DAAD side jobs",
    url: "https://www.daad.de/en/studying-in-germany/work-career/side-jobs/",
    keywords: ["side jobs", "students", "Germany", "work"],
  },
  {
    id: "de-prospects-after",
    label: "Prospects after graduation",
    url: "https://www.make-it-in-germany.com/en/study-vocational-training/studies-in-germany/prospects-after",
    keywords: ["18 months", "job", "graduation", "EU Blue Card"],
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
    id: "uk-graduate-visa",
    label: "Graduate visa",
    url: "https://www.gov.uk/graduate-visa",
    keywords: ["Graduate visa", "2 years", "18 months", "work"],
  },
  {
    id: "ca-off-campus",
    label: "Work off campus as an international student",
    url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html",
    keywords: ["24 hours", "scheduled breaks", "study permit", "work"],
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
    id: "us-educationusa",
    label: "Research Your Options",
    url: "https://educationusa.state.gov/your-5-steps-us-study/research-your-options",
    keywords: ["fit", "ranking", "financial", "12 to 18 months"],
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

      results.push({
        ...item,
        status: response.ok ? "ok" : `http-${response.status}`,
        title: extractTitle(html),
        description:
          extractMeta(html, "description") || extractMeta(html, "og:description"),
        snippet: buildSnippet(text, item.keywords),
      });
    } catch (error) {
      const message =
        error?.name === "AbortError" ? "request timed out" : String(error?.message ?? error);

      results.push({
        ...item,
        status: "error",
        title: "",
        description: "",
        snippet: message,
      });
    } finally {
      clearTimeout(timeout);
    }
  }

  const outputDir = path.resolve("data");
  const outputFile = path.join(outputDir, "external-source-snapshots.scraped.json");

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
