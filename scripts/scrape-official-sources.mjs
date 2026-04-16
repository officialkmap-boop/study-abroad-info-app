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
    id: "se-fees-costs",
    label: "Fees & costs",
    url: "https://studyinsweden.se/plan-your-studies/fees-costs/",
    keywords: ["tuition", "living", "scholarship", "budget"],
  },
  {
    id: "jp-mext",
    label: "Japanese Government (MEXT) Scholarship",
    url: "https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/",
    keywords: ["tuition", "airfare", "eligibility", "scholarship"],
  },
  {
    id: "uk-student-visa",
    label: "Student visa: Overview",
    url: "https://www.gov.uk/student-visa/overview",
    keywords: ["CAS", "money", "work", "Graduate"],
  },
  {
    id: "ca-off-campus",
    label: "Work off campus as an international student",
    url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html",
    keywords: ["24 hours", "scheduled breaks", "study permit", "work"],
  },
  {
    id: "au-gs",
    label: "Genuine Student requirement",
    url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500/genuine-student-requirement",
    keywords: ["study", "student visa", "primary reason", "permanent residence"],
  },
  {
    id: "us-study-in-the-states",
    label: "Working in the United States",
    url: "https://studyinthestates.dhs.gov/students/working-united-states",
    keywords: ["20 hours", "SEVIS", "authorization", "on-campus"],
  },
  {
    id: "kr-gks",
    label: "Various Scholarship Opportunities",
    url: "https://www.studyinkorea.go.kr/it/why/diverseGovSpprt.do",
    keywords: ["airfare", "tuition", "language training", "monthly allowance"],
  },
  {
    id: "cn-study-portal",
    label: "Study in China portal",
    url: "https://apply.studyinchina.edu.cn/",
    keywords: ["Choose Your Program", "Apply and Submit", "universities", "degree program"],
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
