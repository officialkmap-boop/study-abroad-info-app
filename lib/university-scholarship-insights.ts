import type { SourceRecord } from "@/lib/site-data";

export type UniversityScholarshipInsight = {
  universityName: string;
  title: string;
  summary: string;
  highlights: string[];
  sourceCards: SourceRecord[];
};

const snapshotDate = "April 19, 2026";

const universityScholarshipInsights: Record<string, UniversityScholarshipInsight> = {
  "Technical University of Munich": {
    universityName: "Technical University of Munich",
    title: "Official TUM scholarship reality",
    summary:
      "TUM's own scholarship page is useful because it resets expectations. This is not a simple full-funding university story. The main TUM route is modest, need-aware support that usually matters most after enrollment is already underway.",
    highlights: [
      "TUM's international student scholarship is listed at EUR 500 to EUR 1,800 per semester.",
      "The university frames it as one-time aid, but students can apply again in later semesters.",
      "The key constraint is timing: applicants usually need to be enrolled already and reach at least the 3rd bachelor's semester or 2nd master's semester at TUM.",
    ],
    sourceCards: [
      {
        label: "Scholarship for international students of TUM",
        url: "https://www.tum.de/en/studies/fees-and-financial-aid/scholarships/tum-scholarships/scholarship-for-international-students-of-tum",
        type: "Official",
        note: "Best official page for the actual amount, semester timing, and eligibility gate on TUM's direct support route.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Alberta": {
    universityName: "University of Alberta",
    title: "Official UAlberta entrance-award signal",
    summary:
      "Alberta's scholarship story is one of the cleaner Canadian cases because the university spells out an automatic entrance-award route for international undergraduates. It is helpful, but not life-changing enough to justify weak budgeting elsewhere.",
    highlights: [
      "The university says international entrance scholarships can reach up to CAD 5,000.",
      "The page presents this as an automatic route tied to admission rather than a separate scholarship application.",
      "The main filter is academic strength at the time of the admission offer, so students should treat it as a merit boost, not a guaranteed discount.",
    ],
    sourceCards: [
      {
        label: "International Entrance Scholarships - University of Alberta",
        url: "https://www.ualberta.ca/en/admissions/tuition-and-scholarships/international-entrance-scholarships/index.html",
        type: "Official",
        note: "Official Alberta page for automatic international entrance scholarships and the current stated ceiling.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "York University": {
    universityName: "York University",
    title: "Official York entrance-scholarship signal",
    summary:
      "York gives undergraduate applicants a much clearer scholarship story than many Toronto-area universities. The official page makes the awards visible, but it also makes clear that these are still entrance-merit tools, not a full affordability solution for Toronto.",
    highlights: [
      "York lists international automatic entrance scholarships from CAD 2,500 up to CAD 37,500.",
      "The university says no separate application is needed for the automatic entrance route.",
      "The core gate is admission strength, with the page pointing students to a 75%+ final admission average threshold for relevant international direct-entry and transfer routes.",
    ],
    sourceCards: [
      {
        label: "Scholarships and Awards for International Students - York University",
        url: "https://futurestudents.yorku.ca/financing-your-degree/international-scholarships",
        type: "Official",
        note: "Official York undergraduate scholarship page for automatic-award ranges and admission-linked eligibility.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Birmingham": {
    universityName: "University of Birmingham",
    title: "Official Birmingham funding scale",
    summary:
      "Birmingham's official scholarship hub matters because it frames funding as a real part of the international offer, not just a symbolic extra. The numbers can be helpful, but they still need to be read against UK living cost pressure.",
    highlights: [
      "The university says more than GBP 10.5 million in scholarship funding is available for international students.",
      "The official hub surfaces awards in the rough GBP 5,000 to GBP 25,000 range across different routes.",
      "The main caution is that awards and conditions vary by scholarship and level, so students should not translate one headline amount into a guaranteed net cost.",
    ],
    sourceCards: [
      {
        label: "Scholarships for international students - University of Birmingham",
        url: "https://www.birmingham.ac.uk/study/international/fees/scholarships",
        type: "Official",
        note: "Official Birmingham hub for international scholarship scale, filters, and level-specific routes.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Monash University": {
    universityName: "Monash University",
    title: "Official Monash merit-award signal",
    summary:
      "Monash is one of the few Australian universities where the scholarship story can materially move the undergraduate decision. The official merit scholarship is sizeable, but the competition and conditions are real.",
    highlights: [
      "The Monash International Merit Scholarship is currently shown at AUD 15,000 per year, up to AUD 75,000 total for current award settings.",
      "The university says students with a full undergraduate course offer are automatically considered, so there is no separate application for this route.",
      "The award is competitive and comes with ongoing performance expectations, including maintaining at least a distinction average each semester.",
    ],
    sourceCards: [
      {
        label: "Monash International Merit Scholarship",
        url: "https://www.monash.edu/study/fees-scholarships/scholarships/find-a-scholarship/international-merit-5770",
        type: "Official",
        note: "Official Monash scholarship page for current annual value, automatic consideration, and retention conditions.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Arizona State University": {
    universityName: "Arizona State University",
    title: "Official ASU scholarship reality",
    summary:
      "ASU's official international-aid page is useful because it clarifies the U.S. trade-off. Merit money exists, but it is still selective and should be read as partial relief inside a very high total cost environment.",
    highlights: [
      "ASU points international students toward the New American University Scholarship as its main merit-based route.",
      "The university describes the award as variable rather than promising one fixed amount for every student.",
      "The page makes clear that only a limited number of qualified international undergraduates receive this support, so students should budget as if the award is uncertain until confirmed.",
    ],
    sourceCards: [
      {
        label: "International Student Cost of College - ASU",
        url: "https://admission.asu.edu/cost-aid/international",
        type: "Official",
        note: "Official ASU cost-and-aid page for the main international merit route and the reality that total U.S. cost still stays high.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Korea University": {
    universityName: "Korea University",
    title: "Official Korea University scholarship reality",
    summary:
      "Korea University's scholarship story is interesting because it is not just an entrance-page headline. The official site suggests both entry and continuing support routes, which makes scholarship continuity part of the decision.",
    highlights: [
      "The official international page confirms scholarship routes exist for international undergraduates both at entry and after enrollment.",
      "The university's public undergraduate page does not present one simple fixed amount, which is a good reminder to avoid making assumptions from reputation alone.",
      "The practical implication is that students should read Korea University as a place where scholarship potential exists, but category and continuation rules matter as much as the first offer.",
    ],
    sourceCards: [
      {
        label: "Scholarships - Korea University International Undergraduate",
        url: "https://int.korea.edu/kuis/under/scholarship.do",
        type: "Official",
        note: "Official Korea University page for international undergraduate scholarship routes and category-based support logic.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Lund University": {
    universityName: "Lund University",
    title: "Official Lund tuition-waiver signal",
    summary:
      "Lund is one of the clearest scholarship-led decisions in Europe. The official Global Scholarship can materially change the tuition story, but the university is very clear that living costs stay on the student.",
    highlights: [
      "The Lund University Global Scholarship may cover part or all of the tuition fee.",
      "The award is targeted at high-achieving students from outside the EU/EEA applying for degree programs.",
      "The key caveat is that the scholarship does not cover living costs, so the Sweden budget can still break the plan if students focus only on tuition waiver headlines.",
    ],
    sourceCards: [
      {
        label: "Lund University Global Scholarship",
        url: "https://www.lunduniversity.lu.se/study/admission-degree-studies/scholarships-and-awards/lund-university-global-scholarship",
        type: "Official",
        note: "Official Lund scholarship page for tuition coverage logic, target audience, and the living-cost exclusion students must not miss.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Tokyo": {
    universityName: "University of Tokyo",
    title: "Official UTokyo scholarship map",
    summary:
      "The University of Tokyo is useful because the official scholarship page reads like a real funding map, not just one headline prize. Students can see government, university, and private-organization routes in one place, but timing becomes crucial.",
    highlights: [
      "UTokyo's official scholarship page points international students to MEXT, the University of Tokyo Fellowship, PEAK-linked support, and private-organization scholarships.",
      "The support structure is broader than a single tuition reduction, which is one reason Japan can become more attractive once the scholarship layer is understood properly.",
      "The main caution is timing: some routes require applications before arrival in Japan, so students cannot safely wait until admission is settled to start reading the scholarship path.",
    ],
    sourceCards: [
      {
        label: "Scholarships - The University of Tokyo",
        url: "https://www.u-tokyo.ac.jp/en/prospective-students/scholarships.html",
        type: "Official",
        note: "Official UTokyo scholarship hub for pre-arrival and post-arrival funding routes across university, government, and private sources.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Memorial University of Newfoundland": {
    universityName: "Memorial University of Newfoundland",
    title: "Official Memorial funding package signal",
    summary:
      "Memorial's scholarship value is strongest when students read it as a funding-package university, not just a low-tuition university. Its graduate funding page makes clear that internal and external funding can combine, but none of it should be assumed automatically.",
    highlights: [
      "Memorial says graduate funding can include School of Graduate Studies fellowships, assistantships, supervisor grants or contracts, and special initiative funding.",
      "The university treats those packages as competitive and academically eligibility-based rather than guaranteed for every international student.",
      "A key caution is that outside scholarships can replace some internal funding, so students should read the final package carefully instead of simply adding every number together.",
    ],
    sourceCards: [
      {
        label: "Graduate Funding and Scholarships - Memorial University",
        url: "https://www.mun.ca/become/graduate/tuition-fees-and-funding/graduate-funding--scholarships/",
        type: "Official",
        note: "Official Memorial funding page for the mix of fellowships, assistantships, supervisor funding, and external-award interaction.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Sheffield": {
    universityName: "University of Sheffield",
    title: "Official Sheffield scholarship signal",
    summary:
      "Sheffield is one of the cleaner balanced-UK scholarship stories because the university makes the undergraduate award predictable instead of vague. The official page is especially useful for undergrad planning because it ties value and continuation together clearly.",
    highlights: [
      "Sheffield's international undergraduate scholarship is currently listed at GBP 2,500 per year, up to GBP 10,000 across a four-year degree.",
      "The scholarship is annual rather than a one-off, which helps families think in net-cost terms instead of first-year-only optimism.",
      "The main condition is performance: students need to maintain a 60% average and complete at least 120 credits in the previous academic year to keep it going.",
    ],
    sourceCards: [
      {
        label: "International Undergraduate Scholarship 2026 - University of Sheffield",
        url: "https://sheffield.ac.uk/international/fees-and-funding/scholarships/undergraduate/international-undergraduate-scholarship",
        type: "Official",
        note: "Official Sheffield page for annual scholarship value and continuation requirements.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Glasgow": {
    universityName: "University of Glasgow",
    title: "Official Glasgow postgraduate scholarship signal",
    summary:
      "Glasgow's scholarship story becomes more practical when students focus on specific taught-master's routes instead of the whole funding universe. The official Global Leadership Scholarship is a clear example of what the university expects from stronger applicants.",
    highlights: [
      "The Global Leadership Scholarship is listed at GBP 10,000 for postgraduate taught study.",
      "Glasgow positions it for international fee students entering taught master's programs rather than for every study level automatically.",
      "The key gate is academic strength, with the university asking for achievement equivalent to a UK first-class honours profile.",
    ],
    sourceCards: [
      {
        label: "Global Leadership Scholarship - University of Glasgow",
        url: "https://www.gla.ac.uk/scholarships/globalleadershipscholarship/",
        type: "Official",
        note: "Official Glasgow scholarship page for the value, level, and academic competitiveness of this flagship taught-master's route.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Adelaide": {
    universityName: "University of Adelaide",
    title: "Official Adelaide international-scholarship signal",
    summary:
      "Adelaide is one of the better Australian value cases because the university openly presents scholarships as meaningful tuition-reduction tools. The official page is useful because it shows this is a real affordability lever, but not a blanket full-funding promise.",
    highlights: [
      "Adelaide's international scholarship page frames awards at up to 50% tuition reduction.",
      "The university makes clear that some routes are automatic while others still depend on application and scholarship-specific conditions.",
      "The main caution is that award rules vary by scholarship, so students should not treat the 50% headline as the default outcome for every applicant.",
    ],
    sourceCards: [
      {
        label: "International Student Scholarships - Adelaide University",
        url: "https://adelaide.edu.au/study/scholarships/international-students-scholarships/",
        type: "Official",
        note: "Official Adelaide scholarship page for current international scholarship coverage and route variation.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Queensland University of Technology": {
    universityName: "Queensland University of Technology",
    title: "Official QUT tuition-cut signal",
    summary:
      "QUT is one of the stronger practical scholarship stories in Australia because the university presents a real, ongoing tuition-reduction route. That makes QUT especially relevant for value-minded students comparing Brisbane against more expensive city paths.",
    highlights: [
      "QUT's International Merit Scholarship is listed as covering 25% of tuition fees per semester.",
      "The scholarship is ongoing rather than one-time, which matters because it changes the whole degree-cost picture, not just the first invoice.",
      "The main condition is academic continuation, so students should judge it as a reward for staying strong, not just as an entry award.",
    ],
    sourceCards: [
      {
        label: "International Merit Scholarship - QUT",
        url: "https://www.qut.edu.au/study/fees-and-scholarships/scholarships/international-merit-scholarship",
        type: "Official",
        note: "Official QUT page for the 25% ongoing tuition-reduction route and its academic continuation rule.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Waterloo": {
    universityName: "University of Waterloo",
    title: "Official Waterloo entrance-award signal",
    summary:
      "Waterloo's official scholarship story is one of the clearest in Canada for international undergraduates. It does not pretend to solve the whole cost challenge, but it gives a visible first-year discount that families can actually model.",
    highlights: [
      "Waterloo's International Student Entrance Scholarship is currently listed at CAD 10,000 for first year, paid in two CAD 5,000 installments.",
      "The university says the route is automatic for eligible full-time first-year international students entering in the stated intake.",
      "The main caveat is timing and status: students need to remain international fee-paying and fit the first-year admission conditions tied to the scholarship cycle.",
    ],
    sourceCards: [
      {
        label: "Scholarships for International Students - University of Waterloo",
        url: "https://uwaterloo.ca/future-students/financing/international-scholarships",
        type: "Official",
        note: "Official Waterloo scholarship page for the automatic first-year international entrance award and its intake conditions.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Tsukuba": {
    universityName: "University of Tsukuba",
    title: "Official Tsukuba scholarship map",
    summary:
      "Tsukuba becomes more credible once students see that the university separates scholarship routes by application method instead of hiding everything behind one headline page. It feels practical, but only if the applicant follows the right channel.",
    highlights: [
      "Tsukuba's official scholarship page lists university-recommendation routes, individual applications, MEXT, and other doctoral-level support channels.",
      "The university explains that privately financed international students usually enter through either a university-routed scholarship or a direct external application route.",
      "The main caution is method discipline: each scholarship type has its own application path, so students cannot treat the whole page as one single application opportunity.",
    ],
    sourceCards: [
      {
        label: "Scholarships - University of Tsukuba",
        url: "https://www.tsukuba.ac.jp/en/admissions/financial-scholarships/",
        type: "Official",
        note: "Official Tsukuba scholarship page for route types, MEXT linkage, and university-versus-direct application logic.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Tsinghua University": {
    universityName: "Tsinghua University",
    title: "Official Tsinghua funding signal",
    summary:
      "Tsinghua is one of the clearest examples of China's funding logic actually changing the decision. The university's official financial-aid page shows routes that can cover much more than tuition alone.",
    highlights: [
      "Tsinghua's official page points students to the Chinese Government Scholarship and internal tuition scholarships.",
      "The university says the Chinese Government Scholarship can cover tuition, accommodation, stipend, and medical insurance.",
      "The main caution is policy dependence: scholarship distribution and amounts can vary by regulations, and tuition scholarships are competitive and require yearly application attention.",
    ],
    sourceCards: [
      {
        label: "Financial Aid - Tsinghua University",
        url: "https://www.tsinghua.edu.cn/en/Admissions/International_Students1/Financial_Aid.htm",
        type: "Official",
        note: "Official Tsinghua financial-aid page for the government-scholarship route, internal tuition scholarships, and policy caveats.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
};

export function getUniversityScholarshipInsight(universityName: string) {
  return universityScholarshipInsights[universityName];
}
