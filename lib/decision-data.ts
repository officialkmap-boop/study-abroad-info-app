import type { DestinationProfile } from "@/lib/site-data";

export type StudyLevel = "Undergraduate" | "Masters" | "PhD" | "Other";

export type StudyTrackSlug =
  | "business"
  | "mba"
  | "computer-science"
  | "engineering"
  | "science-health"
  | "social-sciences"
  | "humanities";

export type PrioritySlug =
  | "affordability"
  | "ranking"
  | "scholarships"
  | "career"
  | "long-term-stay";

export type StudyTrack = {
  availableLevels: StudyLevel[];
  slug: StudyTrackSlug;
  label: string;
  shortLabel: string;
  description: string;
  subjectExamples: string[];
};

export type PriorityOption = {
  slug: PrioritySlug;
  label: string;
  description: string;
};

export type CountryTrackInsight = {
  track: StudyTrack;
  fitBand: string;
  score: number;
  topSubjects: string[];
  summary: string;
  levelLens: string;
  subjectLens: string;
  scholarshipLens: string;
  priorityLens: string;
  familyLens: string;
  outcomeLens: string;
  workLens: string;
  watchOut: string;
  decisionReasons: string[];
};

export type FamilySummary = {
  headline: string;
  totalCostLabel: string;
  workLabel: string;
  outcomeLabel: string;
  caution: string;
  nextStep: string;
};

export type UniversityDecisionCard = {
  name: string;
  city: string;
  band: "Prestige pick" | "Balanced option" | "Value pick";
  strongestSubjects: string[];
  costLens: string;
  internationalStudentSignal: string;
  partTimeReality: string;
  outcomeLens: string;
  caution: string;
  note: string;
};

export type DestinationDecisionMatch = {
  destination: DestinationProfile;
  insight: CountryTrackInsight;
  fitsBudget: boolean;
  withinBudget: boolean;
  score: number;
};

export type DestinationOutcomeSnapshot = {
  workRules: string;
  payRange: string;
  complianceRisk: string;
  outcomeLens: string;
  prLens: string;
  citizenshipLens: string;
  mobilityLens: string;
};

type CountryReality = {
  familyAngle: string;
  workRules: string;
  payRange: string;
  complianceRisk: string;
  outcomeLens: string;
  prLens: string;
  citizenshipLens: string;
  mobilityLens: string;
  priorityLenses: Record<PrioritySlug, string>;
};

type UniversitySignal = {
  band: "Prestige pick" | "Balanced option" | "Value pick";
  strongestSubjects: string[];
  internationalStudentSignal: string;
  cityAngle: string;
};

const defaultTrack: StudyTrackSlug = "business";
const defaultPriority: PrioritySlug = "affordability";
const defaultLevel: StudyLevel = "Masters";

export const studyLevels: StudyLevel[] = [
  "Undergraduate",
  "Masters",
  "PhD",
  "Other",
];

export const studyTracks: StudyTrack[] = [
  {
    availableLevels: ["Undergraduate", "Masters", "PhD", "Other"],
    slug: "business",
    label: "Business & Management",
    shortLabel: "Business",
    description:
      "For students choosing BBA, BCom, business management, finance, accounting, economics, or general business pathways at undergraduate or master's level.",
    subjectExamples: [
      "BBA",
      "BCom",
      "Business Management",
      "Finance",
      "Accounting",
    ],
  },
  {
    availableLevels: ["Masters", "PhD", "Other"],
    slug: "mba",
    label: "MBA & Professional Business",
    shortLabel: "MBA",
    description:
      "For students thinking about MBA, business analytics, supply chain, or career-switching professional programs.",
    subjectExamples: ["MBA", "Business Analytics", "Supply Chain", "Executive MBA"],
  },
  {
    availableLevels: ["Undergraduate", "Masters", "PhD", "Other"],
    slug: "computer-science",
    label: "Computer Science & IT",
    shortLabel: "CS & IT",
    description:
      "For CSE, software engineering, AI, cybersecurity, data science, and closely related tech fields.",
    subjectExamples: ["CSE", "Software", "AI", "Cybersecurity", "Data Science"],
  },
  {
    availableLevels: ["Undergraduate", "Masters", "PhD", "Other"],
    slug: "engineering",
    label: "Engineering",
    shortLabel: "Engineering",
    description:
      "For EEE, civil, mechanical, industrial, chemical, and other engineering-led paths.",
    subjectExamples: ["EEE", "Civil", "Mechanical", "Industrial", "Chemical"],
  },
  {
    availableLevels: ["Undergraduate", "Masters", "PhD", "Other"],
    slug: "science-health",
    label: "Science, Health & Biotech",
    shortLabel: "Science & Health",
    description:
      "For life sciences, biotech, pharmacy, public health, lab sciences, and health-adjacent programs.",
    subjectExamples: [
      "Public Health",
      "Biotech",
      "Pharmacy",
      "Biology",
      "Health Sciences",
    ],
  },
  {
    availableLevels: ["Undergraduate", "Masters", "PhD", "Other"],
    slug: "social-sciences",
    label: "Social Sciences & Economics",
    shortLabel: "Social Sciences",
    description:
      "For economics, development studies, IR, sociology, policy, education, and related disciplines.",
    subjectExamples: [
      "Economics",
      "Development Studies",
      "International Relations",
      "Policy",
      "Education",
    ],
  },
  {
    availableLevels: ["Undergraduate", "Masters", "PhD", "Other"],
    slug: "humanities",
    label: "Humanities & Arts",
    shortLabel: "Humanities",
    description:
      "For English, media, communication, history, design, and other creative or humanities-led degrees.",
    subjectExamples: ["English", "Media", "Communication", "History", "Design"],
  },
];

export const priorityOptions: PriorityOption[] = [
  {
    slug: "affordability",
    label: "Keep cost under control",
    description:
      "Best when the family budget matters more than prestige headlines.",
  },
  {
    slug: "ranking",
    label: "Protect brand value",
    description:
      "Best when reputation, subject strength, and long-term signal matter most.",
  },
  {
    slug: "scholarships",
    label: "Maximize scholarship chance",
    description:
      "Best when a scholarship changes whether the plan is realistic at all.",
  },
  {
    slug: "career",
    label: "Improve job outcomes",
    description:
      "Best when the focus is employability, internships, and post-degree work.",
  },
  {
    slug: "long-term-stay",
    label: "Keep PR or migration open",
    description:
      "Best when staying after graduation matters to the student or sponsor.",
  },
];

const destinationTrackScores: Record<
  DestinationProfile["slug"],
  Record<StudyTrackSlug, 1 | 2 | 3 | 4>
> = {
  germany: {
    business: 3,
    mba: 2,
    "computer-science": 4,
    engineering: 4,
    "science-health": 3,
    "social-sciences": 3,
    humanities: 2,
  },
  canada: {
    business: 3,
    mba: 3,
    "computer-science": 3,
    engineering: 3,
    "science-health": 3,
    "social-sciences": 3,
    humanities: 2,
  },
  uk: {
    business: 4,
    mba: 4,
    "computer-science": 3,
    engineering: 3,
    "science-health": 3,
    "social-sciences": 4,
    humanities: 4,
  },
  australia: {
    business: 3,
    mba: 3,
    "computer-science": 3,
    engineering: 3,
    "science-health": 4,
    "social-sciences": 3,
    humanities: 2,
  },
  usa: {
    business: 4,
    mba: 4,
    "computer-science": 4,
    engineering: 4,
    "science-health": 4,
    "social-sciences": 3,
    humanities: 2,
  },
  "south-korea": {
    business: 2,
    mba: 2,
    "computer-science": 3,
    engineering: 4,
    "science-health": 3,
    "social-sciences": 2,
    humanities: 1,
  },
  sweden: {
    business: 3,
    mba: 2,
    "computer-science": 4,
    engineering: 4,
    "science-health": 3,
    "social-sciences": 3,
    humanities: 2,
  },
  japan: {
    business: 2,
    mba: 2,
    "computer-science": 3,
    engineering: 4,
    "science-health": 3,
    "social-sciences": 2,
    humanities: 1,
  },
  china: {
    business: 3,
    mba: 2,
    "computer-science": 4,
    engineering: 4,
    "science-health": 3,
    "social-sciences": 2,
    humanities: 1,
  },
};

const defaultTrackSubjects: Record<StudyTrackSlug, string[]> = {
  business: ["BBA", "Management", "Finance", "Accounting"],
  mba: ["MBA", "Business Analytics", "Supply Chain", "Management"],
  "computer-science": ["CSE", "AI", "Data Science", "Software"],
  engineering: ["EEE", "Civil", "Mechanical", "Industrial"],
  "science-health": ["Public Health", "Biotech", "Pharmacy", "Health Sciences"],
  "social-sciences": [
    "Economics",
    "Development Studies",
    "International Relations",
    "Education",
  ],
  humanities: ["English", "Media", "Communication", "Design"],
};

const subjectHighlights: Partial<
  Record<DestinationProfile["slug"], Partial<Record<StudyTrackSlug, string[]>>>
> = {
  germany: {
    engineering: ["Mechanical", "Automotive", "Industrial", "EEE"],
    "computer-science": ["CSE", "AI", "Embedded Systems", "Data Engineering"],
  },
  canada: {
    business: ["Finance", "Accounting", "Supply Chain", "Economics"],
    "science-health": ["Public Health", "Nursing-led tracks", "Health Systems"],
  },
  uk: {
    mba: ["MBA", "Finance", "Marketing", "Business Analytics"],
    humanities: ["English", "Media", "Law-adjacent policy", "History"],
  },
  australia: {
    "science-health": ["Public Health", "Health Systems", "Biotech", "Nursing"],
    engineering: ["Civil", "Mining-adjacent", "Mechanical", "Environmental"],
  },
  usa: {
    "computer-science": ["CSE", "AI", "Cybersecurity", "Data Science"],
    business: ["Management", "Entrepreneurship", "Finance", "Supply Chain"],
  },
  "south-korea": {
    engineering: ["EEE", "Materials", "Mechanical", "Industrial"],
    "computer-science": ["CSE", "Semiconductor systems", "AI", "Robotics"],
  },
  sweden: {
    engineering: ["Mechanical", "Sustainability", "Industrial", "Automotive"],
    "computer-science": ["Software", "Data", "Embedded Systems", "AI"],
  },
  japan: {
    engineering: ["Robotics", "Mechanical", "Materials", "Industrial"],
    "computer-science": ["AI", "Software", "Computing systems", "Data"],
  },
  china: {
    engineering: ["EEE", "Manufacturing", "Civil", "Industrial"],
    "computer-science": ["AI", "Software", "Data Science", "Telecom systems"],
  },
};

const levelAdjustments: Record<
  StudyLevel,
  Partial<Record<DestinationProfile["slug"], number>>
> = {
  Undergraduate: {
    canada: 0.35,
    uk: 0.4,
    australia: 0.35,
    usa: 0.25,
    germany: -0.2,
    "south-korea": -0.1,
    japan: -0.05,
    china: 0.05,
  },
  Masters: {
    germany: 0.35,
    uk: 0.15,
    australia: 0.15,
    sweden: 0.3,
    japan: 0.2,
    china: 0.15,
  },
  PhD: {
    germany: 0.35,
    usa: 0.35,
    sweden: 0.25,
    japan: 0.25,
    china: 0.25,
    canada: 0.15,
  },
  Other: {},
};

const exactSubjectAdjustments: Partial<
  Record<
    StudyTrackSlug,
    Record<string, Partial<Record<DestinationProfile["slug"], number>>>
  >
> = {
  business: {
    BBA: { uk: 0.45, canada: 0.35, australia: 0.25, usa: 0.15, germany: 0.1 },
    BCom: { canada: 0.4, australia: 0.25, uk: 0.2, germany: 0.1 },
    "Business Management": { uk: 0.45, australia: 0.3, canada: 0.2, usa: 0.15 },
    Finance: { uk: 0.45, usa: 0.4, canada: 0.25, germany: 0.2, australia: 0.2 },
    Accounting: { canada: 0.4, uk: 0.35, australia: 0.3, usa: 0.15 },
  },
  mba: {
    MBA: { usa: 0.45, uk: 0.35, australia: 0.3, canada: 0.2 },
    "Business Analytics": { usa: 0.35, uk: 0.3, australia: 0.25, canada: 0.25, germany: 0.15 },
    "Supply Chain": { canada: 0.35, australia: 0.25, usa: 0.2, germany: 0.2, uk: 0.15 },
    "Executive MBA": { uk: 0.35, usa: 0.35, australia: 0.2 },
  },
  "computer-science": {
    CSE: { usa: 0.45, germany: 0.4, canada: 0.35, sweden: 0.25, china: 0.25 },
    Software: { germany: 0.35, sweden: 0.3, usa: 0.3, canada: 0.25, japan: 0.2 },
    AI: { usa: 0.45, china: 0.45, germany: 0.35, "south-korea": 0.35, japan: 0.25 },
    Cybersecurity: { usa: 0.4, uk: 0.3, canada: 0.3, australia: 0.2 },
    "Data Science": { usa: 0.4, canada: 0.3, germany: 0.25, uk: 0.2, australia: 0.2 },
  },
  engineering: {
    EEE: { germany: 0.35, "south-korea": 0.35, china: 0.35, japan: 0.25 },
    Civil: { australia: 0.3, canada: 0.25, uk: 0.2, germany: 0.15 },
    Mechanical: { germany: 0.45, japan: 0.35, "south-korea": 0.25, sweden: 0.2 },
    Industrial: { germany: 0.35, sweden: 0.3, japan: 0.25, china: 0.2 },
    Chemical: { germany: 0.25, usa: 0.25, uk: 0.2, australia: 0.15 },
  },
  "science-health": {
    "Public Health": { australia: 0.45, uk: 0.4, canada: 0.35, sweden: 0.25 },
    Biotech: { germany: 0.35, sweden: 0.25, china: 0.25, australia: 0.2, usa: 0.2 },
    Pharmacy: { australia: 0.3, canada: 0.3, uk: 0.25, japan: 0.15 },
    Biology: { usa: 0.35, germany: 0.25, sweden: 0.25, canada: 0.2 },
    "Health Sciences": { canada: 0.4, australia: 0.35, uk: 0.25 },
  },
};

const scholarshipPracticalityScores: Partial<
  Record<DestinationProfile["slug"], 1 | 2 | 3 | 4>
> = {
  germany: 3,
  canada: 2,
  uk: 3,
  australia: 4,
  usa: 2,
  "south-korea": 4,
  sweden: 4,
  japan: 4,
  china: 4,
};

const priorityDecisionBoosts: Record<
  Exclude<PrioritySlug, "scholarships">,
  Partial<Record<DestinationProfile["slug"], number>>
> = {
  affordability: {
    germany: 4,
    china: 3,
    japan: 2,
    "south-korea": 2,
    canada: 1,
    uk: 0,
    australia: 0,
    usa: -1,
    sweden: 0,
  },
  ranking: {
    usa: 4,
    uk: 4,
    canada: 3,
    australia: 3,
    germany: 3,
    sweden: 2,
    japan: 2,
    china: 2,
    "south-korea": 2,
  },
  career: {
    usa: 4,
    canada: 4,
    australia: 4,
    germany: 3,
    sweden: 3,
    uk: 3,
    china: 2,
    japan: 2,
    "south-korea": 2,
  },
  "long-term-stay": {
    canada: 4,
    australia: 4,
    germany: 3,
    sweden: 2,
    uk: 2,
    usa: 1,
    japan: 1,
    china: 1,
    "south-korea": 1,
  },
};

const countryRealities: Record<DestinationProfile["slug"], CountryReality> = {
  germany: {
    familyAngle:
      "Usually strongest for families who care about value more than fast convenience.",
    workRules:
      "Legal student work is a support tool, not a rescue plan. Language can change the job market sharply.",
    payRange:
      "Part-time pay can help cover monthly pressure, but rent and setup costs still need family planning.",
    complianceRisk:
      "Students do talk about off-the-books pressure. The visa and long-term stay risk is too high to treat that casually.",
    outcomeLens:
      "Strongest after graduation when the student has technical skills and starts planning language and internships early.",
    prLens: "Possible but selective, and much easier with strong work integration.",
    citizenshipLens:
      "A long-term path exists, but it is not a quick payoff country for most students.",
    mobilityLens:
      "The degree travels well inside Europe when the student builds experience and language fit.",
    priorityLenses: {
      affordability:
        "Germany usually stays in the conversation when tuition pressure is the first filter.",
      ranking:
        "Brand value is there, but subject fit and city choice matter more than chasing one famous name.",
      scholarships:
        "Scholarships help, but Germany often wins because total cost can stay lower even without a full ride.",
      career:
        "Works best for technical students who can connect study with work exposure before graduation.",
      "long-term-stay":
        "A workable long-term path exists, but it rewards patience and clean compliance.",
    },
  },
  canada: {
    familyAngle:
      "Canada feels organized and familiar to many Bangladeshi families, but cost pressure has to be faced honestly.",
    workRules:
      "Legal part-time work is part of the plan for many students, though major-city competition can still be rough.",
    payRange:
      "Hourly pay often looks attractive on paper, but housing cost can eat the comfort quickly.",
    complianceRisk:
      "When students get squeezed by rent, bad decisions happen. The immigration downside is too serious to normalize.",
    outcomeLens:
      "Still attractive for work outcomes, but city choice and program value matter more than ever.",
    prLens: "One of the clearer long-term pathways, but no longer a low-effort path.",
    citizenshipLens:
      "Possible for many students, though the timeline and competitiveness are heavier than old marketing suggests.",
    mobilityLens:
      "Canadian education and work exposure can travel well, especially into North American employers.",
    priorityLenses: {
      affordability:
        "Canada is rarely the cheapest option, so the app should help students kill unrealistic dreams early.",
      ranking:
        "Good fit when users want a clean mix of reputation, structure, and work outcome potential.",
      scholarships:
        "Scholarships matter, but students usually still need a serious cash plan.",
      career:
        "Canada stays compelling when the student is targeting practical employability after graduation.",
      "long-term-stay":
        "Still relevant for PR-minded users, but they need a more sober view than old consultancy slogans.",
    },
  },
  uk: {
    familyAngle:
      "The UK sells speed and brand value well, but families need to see the total one-year cost clearly.",
    workRules:
      "Legal work exists, but students should not assume one-year courses leave much room for trial-and-error.",
    payRange:
      "Pay can look workable, but the cost story changes fast in high-demand cities.",
    complianceRisk:
      "Short-course intensity means bad work choices can backfire quickly. Students need clean boundaries.",
    outcomeLens:
      "Best when the subject has clear employability or the student values brand signal over low cost.",
    prLens: "Possible, but much more dependent on post-study job conversion than on wishful thinking.",
    citizenshipLens:
      "A route exists, but the UK is not the easy long-stay promise many students first imagine.",
    mobilityLens:
      "A UK degree carries strong signaling power, especially for business, social sciences, and global-facing roles.",
    priorityLenses: {
      affordability:
        "The UK is rarely the value winner once full living cost is in BDT.",
      ranking:
        "Very strong when the buyer cares about prestige and short program duration.",
      scholarships:
        "Scholarships can change the conversation fast, especially for strong branded universities.",
      career:
        "Good for students who want a short program and can move fast into employability planning.",
      "long-term-stay":
        "The long-term story depends much more on what happens after graduation than on the degree alone.",
    },
  },
  australia: {
    familyAngle:
      "Australia can feel worth it when the goal is a practical path with stronger work visibility, but the cost is real.",
    workRules:
      "Work is part of the student reality, but the budget should still stand without heroic assumptions.",
    payRange:
      "Hourly pay can be attractive, though city and housing pressure still shape the real picture.",
    complianceRisk:
      "Students under money pressure may hear bad advice. The app should keep the line clear and practical.",
    outcomeLens:
      "Often strongest for applied, health-linked, and employability-focused students.",
    prLens: "Possible, with subject and occupation choice making a big difference.",
    citizenshipLens:
      "Long-term settlement can happen, but students should not treat every course as a migration shortcut.",
    mobilityLens:
      "Australian education can open both local work routes and mobility into other English-speaking markets.",
    priorityLenses: {
      affordability:
        "Australia works only when the family has a real plan, not a hope that work will cover the gap.",
      ranking:
        "A strong option when users want reputable universities with practical graduate outcomes.",
      scholarships:
        "Scholarships matter more here because they can decide whether the path is viable at all.",
      career:
        "One of the better fits for users who care about practical job pathways after study.",
      "long-term-stay":
        "Strong for users who want the option to stay, but subject choice matters a lot.",
    },
  },
  usa: {
    familyAngle:
      "The US wins when the student has a real academic story and either funding or a family willing to back ambition.",
    workRules:
      "Work options are tightly structured. Students need to understand the difference between legal campus work and wishful thinking.",
    payRange:
      "Student jobs can help with day-to-day life, but the bigger financial story is still tuition and funding.",
    complianceRisk:
      "The downside of casual non-compliance is too high. The app should stay strict and clear here.",
    outcomeLens:
      "Still excellent for high-value academic and technical tracks, especially when the student builds research or internship credibility.",
    prLens:
      "Possible but usually complex; the US should not be marketed as the easiest long-term stay path.",
    citizenshipLens:
      "A long route exists, but it is one of the least simple settlement stories in this group.",
    mobilityLens:
      "US education carries global signaling power, especially for tech, research, and business-heavy careers.",
    priorityLenses: {
      affordability:
        "The US only makes sense if funding and shortlist discipline are strong.",
      ranking:
        "A top choice when the buyer is explicitly paying for brand, research, and employer signal.",
      scholarships:
        "Funding is often the difference between impossible and realistic.",
      career:
        "Still a major career play for strong profiles, especially in technical and research-heavy lanes.",
      "long-term-stay":
        "A degree alone is not a migration plan. The app should make that obvious.",
    },
  },
  "south-korea": {
    familyAngle:
      "South Korea is strongest when scholarships and technical strength matter more than easy cultural fit.",
    workRules:
      "Work opportunities can depend heavily on language and local adaptation.",
    payRange:
      "Students may find part-time work, but the market is not equally easy for every international student.",
    complianceRisk:
      "Language and cash pressure can push students into bad calls, so the compliance message should stay blunt.",
    outcomeLens:
      "Strongest for engineering and technical students who are open to a more structured, language-sensitive environment.",
    prLens:
      "Possible, but much less naturally open than the countries students usually hear about first.",
    citizenshipLens:
      "A much narrower long-term settlement story for most students.",
    mobilityLens:
      "Good degrees can still help students move into regional or global technical roles later.",
    priorityLenses: {
      affordability:
        "Interesting when scholarship support is strong; less attractive if the student must self-fund heavily.",
      ranking:
        "Good choice for users chasing strong technical institutions outside the usual English-speaking list.",
      scholarships:
        "Scholarships are one of the biggest reasons this destination stays attractive.",
      career:
        "Best for technically oriented students willing to handle a steeper adaptation curve.",
      "long-term-stay":
        "Not the cleanest long-term stay play unless the student knows why this route fits them.",
    },
  },
  sweden: {
    familyAngle:
      "Sweden works when the student wants a polished academic environment and can face the full cost honestly.",
    workRules:
      "Legal work exists, but cost pressure and city competition still matter. Students should not romanticize it.",
    payRange:
      "Hourly pay can look healthy, though overall living cost quickly reframes the picture.",
    complianceRisk:
      "Students still need a real money plan. A high-cost setting punishes casual assumptions.",
    outcomeLens:
      "Strong for engineering, design-adjacent, sustainability, and technical innovation tracks.",
    prLens: "Possible but selective, especially when work conversion is strong.",
    citizenshipLens:
      "A long-term path exists, but it is not a low-friction route for most students.",
    mobilityLens:
      "A Swedish degree can travel well across European and innovation-heavy roles.",
    priorityLenses: {
      affordability:
        "Sweden rarely wins on headline cost, so the app should make the full budget picture unavoidable.",
      ranking:
        "A strong fit for users who care about quality and academic environment more than lowest cost.",
      scholarships:
        "Scholarships can completely change the viability of Sweden for Bangladeshi students.",
      career:
        "Best for users targeting innovation-heavy, technical, or sustainability-linked careers.",
      "long-term-stay":
        "The long-term story is possible but should not be sold as easy.",
    },
  },
  japan: {
    familyAngle:
      "Japan becomes attractive when the student wants serious academic quality with a structured scholarship path.",
    workRules:
      "Work access exists, but language and adaptation matter a lot more than casual marketing suggests.",
    payRange:
      "Part-time pay can help, but students still need a stable base plan before arrival.",
    complianceRisk:
      "Students may hear shortcuts, especially under pressure. The app should keep the consequences clear.",
    outcomeLens:
      "Strongest for engineering, research, and students open to a disciplined environment.",
    prLens:
      "Possible, but not the easiest route for students who mainly want a migration-first path.",
    citizenshipLens:
      "A long-term route exists but usually demands patience, compliance, and real integration.",
    mobilityLens:
      "Japanese university branding can travel well for technical and research-led profiles.",
    priorityLenses: {
      affordability:
        "Japan gets more attractive when scholarships or lower-cost living outside the most expensive cities are in play.",
      ranking:
        "A strong brand-and-quality option for users who are open to a different cultural environment.",
      scholarships:
        "Scholarship pathways are a core reason Japan stays on serious shortlists.",
      career:
        "Best for users targeting technical or research-heavy careers and willing to adapt carefully.",
      "long-term-stay":
        "Not the simplest migration play, so the user needs clarity before committing.",
    },
  },
  china: {
    familyAngle:
      "China can be a powerful value-and-scale play when the student wants strong technical options and serious scholarship leverage.",
    workRules:
      "Students should be conservative about work assumptions and verify rules carefully.",
    payRange:
      "Part-time expectations should stay secondary to tuition and scholarship planning.",
    complianceRisk:
      "This is not a destination where casual assumptions around work compliance should be normalized.",
    outcomeLens:
      "Strongest for engineering, technology, and students comfortable with a fast-changing environment.",
    prLens:
      "Usually weaker as a straight migration play than as a cost-aware academic strategy.",
    citizenshipLens:
      "A long-term citizenship path is not the main reason most Bangladeshi students choose China.",
    mobilityLens:
      "A China degree can still support later movement, especially in technical and regional career paths.",
    priorityLenses: {
      affordability:
        "China can become very compelling when scholarship support is strong and the subject fit is technical.",
      ranking:
        "Good for users who want large-scale institutions with visible technical reputation.",
      scholarships:
        "Scholarships are a major reason to keep China on the table.",
      career:
        "More attractive for technical and industry-linked students than for prestige-only buyers.",
      "long-term-stay":
        "This is usually a study-and-career play before it is a long-term migration play.",
    },
  },
};

const universitySignals: Record<string, UniversitySignal> = {
  "Technical University of Munich": {
    band: "Prestige pick",
    strongestSubjects: ["Engineering", "CSE", "AI", "Management"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Munich is premium-cost, but the employer signal is hard to ignore.",
  },
  "RWTH Aachen University": {
    band: "Balanced option",
    strongestSubjects: ["Mechanical", "Industrial", "CSE", "EEE"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "Aachen usually feels more manageable than the flashiest cities.",
  },
  "University of Freiburg": {
    band: "Value pick",
    strongestSubjects: ["Life Sciences", "Sustainability", "Humanities", "Data"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "A calmer city can make the total budget feel more predictable.",
  },
  "Freie Universität Berlin": {
    band: "Balanced option",
    strongestSubjects: ["Humanities", "Social sciences", "Law", "Policy"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Berlin gives the university strong visibility, but housing and admin discipline still matter.",
  },
  "University of Bonn": {
    band: "Balanced option",
    strongestSubjects: ["Economics", "Mathematics", "Policy", "Social sciences"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "Bonn usually feels like a steadier value conversation than Germany's flashiest city choices.",
  },
  "University of Cologne": {
    band: "Balanced option",
    strongestSubjects: ["Business", "Economics", "Law", "Social sciences"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Cologne gives a strong urban environment without making the whole budget story feel impossible.",
  },
  "Karlsruhe Institute of Technology": {
    band: "Prestige pick",
    strongestSubjects: ["Engineering", "Computer Science", "AI", "Data"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "KIT is one of the clearest technical signals in this Germany set.",
  },
  "Heidelberg University": {
    band: "Prestige pick",
    strongestSubjects: ["Medicine", "Life Sciences", "Humanities", "Policy"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "Heidelberg adds old-university brand value with a city that many students find easier to read than larger metro hubs.",
  },
  "University of Alberta": {
    band: "Prestige pick",
    strongestSubjects: ["Engineering", "Business", "Public Health", "Data"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Edmonton often lands better than Toronto for value-conscious families.",
  },
  "York University": {
    band: "Balanced option",
    strongestSubjects: ["Business", "Law-adjacent social sciences", "Media", "Data"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Toronto keeps opportunity high but raises the cost conversation quickly.",
  },
  "Memorial University of Newfoundland": {
    band: "Value pick",
    strongestSubjects: ["Engineering", "Business", "Earth sciences", "Public policy"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "A value-focused location can keep the family budget conversation calmer.",
  },
  "University of Ottawa": {
    band: "Balanced option",
    strongestSubjects: ["Law", "Policy", "Business", "Social sciences"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Ottawa is useful when policy, bilingual context, and public-university value all matter.",
  },
  "Queen's University": {
    band: "Prestige pick",
    strongestSubjects: ["Business", "Engineering", "Policy", "Social sciences"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Queen's is one of those Canadian brands that families read as a serious signal quickly.",
  },
  "University of Birmingham": {
    band: "Prestige pick",
    strongestSubjects: ["Business", "Engineering", "Economics", "Public Health"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Birmingham often feels more balanced than London without losing brand strength.",
  },
  "University of Sheffield": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Social sciences", "Architecture", "Data"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "A strong student city can help the overall quality-of-life story.",
  },
  "University of Glasgow": {
    band: "Value pick",
    strongestSubjects: ["Business", "Life sciences", "Humanities", "Computing"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Glasgow often feels like a sharper value conversation than southern UK cities.",
  },
  "University College London": {
    band: "Prestige pick",
    strongestSubjects: ["Business", "Economics", "Policy", "Humanities"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "UCL is the kind of London signal that often changes how families think about the shortlist.",
  },
  "Imperial College London": {
    band: "Prestige pick",
    strongestSubjects: ["Engineering", "Computer Science", "Data", "Science"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Imperial is a top-end technical and quantitative benchmark in the UK set.",
  },
  "Monash University": {
    band: "Prestige pick",
    strongestSubjects: ["Pharmacy", "Engineering", "Business", "Data"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Melbourne adds cost, but it also widens the opportunity surface.",
  },
  "University of Adelaide": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Food sciences", "Public Health", "Business"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "Adelaide usually opens a softer cost and settlement conversation than Sydney or Melbourne.",
  },
  "Queensland University of Technology": {
    band: "Value pick",
    strongestSubjects: ["Design", "Business", "IT", "Built environment"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Brisbane often feels practical for students chasing employability without top-tier tuition.",
  },
  "University of Technology Sydney": {
    band: "Balanced option",
    strongestSubjects: ["Business", "Design", "Computer Science", "Engineering"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "UTS is a strong applied Sydney option when industry fit matters more than pure prestige.",
  },
  "Deakin University": {
    band: "Value pick",
    strongestSubjects: ["Business", "Health", "Education", "IT"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Deakin is often a calmer value choice for students who want practical Australian outcomes.",
  },
  "Arizona State University": {
    band: "Prestige pick",
    strongestSubjects: ["Business", "Engineering", "Computer Science", "Public Policy"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "ASU works best when the student wants scale, flexibility, and a strong applied ecosystem.",
  },
  "University of Illinois Chicago": {
    band: "Balanced option",
    strongestSubjects: ["Public Health", "Engineering", "Business", "Data"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Chicago adds cost but keeps the career story alive for many fields.",
  },
  "University of Texas at Arlington": {
    band: "Value pick",
    strongestSubjects: ["Engineering", "Computer Science", "Business", "Health"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Texas can give value-minded students a more manageable big-country entry point.",
  },
  "Seoul National University": {
    band: "Prestige pick",
    strongestSubjects: ["Engineering", "Computer Science", "Economics", "Public Policy"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "Seoul brings brand power, but language and city cost both stay in the story.",
  },
  "Korea University": {
    band: "Balanced option",
    strongestSubjects: ["Business", "Engineering", "International studies", "Data"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Still Seoul-led, so the student should not separate university fit from city reality.",
  },
  "Kyungpook National University": {
    band: "Value pick",
    strongestSubjects: ["Engineering", "Sciences", "IT", "Agriculture-adjacent fields"],
    internationalStudentSignal: "Limited to adequate international depth",
    cityAngle: "This is the kind of option families look at when value matters more than brand flash.",
  },
  "Lund University": {
    band: "Prestige pick",
    strongestSubjects: ["Engineering", "Business", "Social Sciences", "Sustainability"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Lund is not cheap, but the international environment is one of its real strengths.",
  },
  "KTH Royal Institute of Technology": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Computer Science", "Architecture", "Data"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Stockholm brings strong technical energy and strong cost pressure at the same time.",
  },
  "Uppsala University": {
    band: "Value pick",
    strongestSubjects: ["Life sciences", "Humanities", "Social sciences", "Data"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "Uppsala can feel academically serious without the heaviest metro premium.",
  },
  "University of Gothenburg": {
    band: "Balanced option",
    strongestSubjects: ["Business", "Social sciences", "Engineering", "Humanities"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Gothenburg gives Sweden a more balanced city story than Stockholm while still feeling internationally relevant.",
  },
  "Lulea University of Technology": {
    band: "Value pick",
    strongestSubjects: ["Engineering", "Computer Science", "Design", "Data"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Lulea is useful when the student wants a technical path with a calmer cost profile.",
  },
  "Stockholm School of Economics": {
    band: "Prestige pick",
    strongestSubjects: ["Business", "Economics", "Finance", "Data"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "SSE is the kind of business signal families understand quickly, even before they study the details.",
  },
  "Umea University": {
    band: "Value pick",
    strongestSubjects: ["Life sciences", "Humanities", "Social sciences", "Design"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Umea makes more sense when the budget story matters as much as the academic story.",
  },
  "Karolinska Institutet": {
    band: "Prestige pick",
    strongestSubjects: ["Medicine", "Health sciences", "Public health", "Biomedicine"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Karolinska is the clearest health-science brand in the Sweden shortlist set.",
  },
  "University of Borås": {
    band: "Value pick",
    strongestSubjects: ["Design", "Textiles", "Business", "IT"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Borås works when applied study and a calmer value story both matter.",
  },
  "University of Tokyo": {
    band: "Prestige pick",
    strongestSubjects: ["Engineering", "Computer Science", "Economics", "Sciences"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "Tokyo raises both the brand and the cost story immediately.",
  },
  "Kyoto University": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Sciences", "Humanities", "Policy"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Kyoto often feels more academic-first than hustle-first.",
  },
  "Osaka University": {
    band: "Value pick",
    strongestSubjects: ["Engineering", "Health sciences", "Business", "Data"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Osaka can look more balanced when the family wants strong academics without the very top Tokyo premium.",
  },
  "Tsinghua University": {
    band: "Prestige pick",
    strongestSubjects: ["Engineering", "Computer Science", "Economics", "Policy"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Brand value is elite, so the student should be sure the environment fits their actual goal.",
  },
  "Shanghai Jiao Tong University": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Business", "Computer Science", "Health"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Shanghai gives huge energy and huge cost pressure at the same time.",
  },
  "Xiamen University": {
    band: "Value pick",
    strongestSubjects: ["Business", "Economics", "Marine sciences", "Engineering"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "This kind of option becomes interesting when scholarship and value are both in play.",
  },
  "Humboldt University of Berlin": {
    band: "Prestige pick",
    strongestSubjects: ["Humanities", "Social sciences", "Law", "Data"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Berlin brings strong global energy, but housing and admin discipline still matter.",
  },
  "University of Stuttgart": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Automotive", "Mechanical", "Computer Science"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "Stuttgart is technical and practical, with industry connections that many students value.",
  },
  "University of Mannheim": {
    band: "Value pick",
    strongestSubjects: ["Business", "Economics", "Data", "Social sciences"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Mannheim offers a serious business signal without the same cost intensity as Germany's hottest cities.",
  },
  "University of Toronto": {
    band: "Prestige pick",
    strongestSubjects: ["Business", "Engineering", "Computer Science", "Public policy"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Toronto is the brand center, but the cost story is the first thing families should read carefully.",
  },
  "University of British Columbia": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Computer Science", "Business", "Environmental sciences"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Vancouver feels globally attractive, but it keeps the budget conversation honest.",
  },
  "McGill University": {
    band: "Value pick",
    strongestSubjects: ["Business", "Health sciences", "Economics", "Social sciences"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Montreal can be more approachable on value than Toronto or Vancouver while still carrying strong brand weight.",
  },
  "University of Manchester": {
    band: "Prestige pick",
    strongestSubjects: ["Business", "Engineering", "Computer Science", "Social sciences"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Manchester has big-city energy and strong employer visibility, which helps the brand story.",
  },
  "University of Bristol": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Law", "Economics", "Humanities"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Bristol is well regarded, but students still need to read the budget before falling for the name alone.",
  },
  "University of Nottingham": {
    band: "Value pick",
    strongestSubjects: ["Business", "Pharmacy", "Engineering", "Social sciences"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "Nottingham often works when the student wants a respected UK option with a more manageable value story.",
  },
  "University of Melbourne": {
    band: "Prestige pick",
    strongestSubjects: ["Business", "Law", "Engineering", "Data"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Melbourne gives strong prestige and strong cost pressure at the same time.",
  },
  "UNSW Sydney": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Computer Science", "Business", "Finance"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Sydney keeps the opportunity surface wide, but the price tag stays serious.",
  },
  "University of Queensland": {
    band: "Value pick",
    strongestSubjects: ["Science", "Health", "Engineering", "Business"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Brisbane usually softens the city-cost conversation compared with Sydney or Melbourne.",
  },
  "University of California, Berkeley": {
    band: "Prestige pick",
    strongestSubjects: ["Computer Science", "Engineering", "Economics", "Public policy"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Berkeley carries elite brand value, but cost and funding need to be handled with discipline.",
  },
  "University of Michigan": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Business", "Data", "Public health"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Ann Arbor gives strong school energy with a more measured cost story than the coastal hotspots.",
  },
  "Purdue University": {
    band: "Value pick",
    strongestSubjects: ["Engineering", "Computer Science", "Industrial", "Sciences"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Purdue often feels easier to justify when the family wants a practical technical path.",
  },
  "Yonsei University": {
    band: "Prestige pick",
    strongestSubjects: ["Business", "Engineering", "International studies", "Data"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Yonsei gives Seoul prestige and strong visibility, but language and cost still matter a lot.",
  },
  "Sungkyunkwan University": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Business", "AI", "Data"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "A strong Seoul option when the student wants industry links and a serious academic path.",
  },
  "Hanyang University": {
    band: "Value pick",
    strongestSubjects: ["Engineering", "Architecture", "Computer Science", "Industrial"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Hanyang is attractive when practical reputation matters more than the flashiest capital-brand framing.",
  },
  "Stockholm University": {
    band: "Prestige pick",
    strongestSubjects: ["Social sciences", "Law", "Business", "Humanities"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Stockholm brings strong international energy and keeps the cost pressure visible at the same time.",
  },
  "Chalmers University of Technology": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Sustainability", "Data", "Architecture"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "Chalmers feels like a serious technical bet for students who want innovation and structure.",
  },
  "Linköping University": {
    band: "Value pick",
    strongestSubjects: ["Engineering", "Computer Science", "Health tech", "Design"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Linköping can be interesting when students want strong academics with a calmer value story.",
  },
  "Tohoku University": {
    band: "Prestige pick",
    strongestSubjects: ["Engineering", "Materials", "Science", "Data"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "Tohoku gives a research-heavy technical signal without relying only on Tokyo branding.",
  },
  "Nagoya University": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Robotics", "Economics", "Sciences"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Nagoya gives a strong academic reputation with a more practical city balance.",
  },
  "Hokkaido University": {
    band: "Value pick",
    strongestSubjects: ["Agriculture", "Environmental sciences", "Engineering", "Public policy"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Hokkaido can be attractive when the student wants a different city profile and a more measured cost story.",
  },
  "Technical University of Berlin": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Computer Science", "Urban planning", "Design"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "Berlin adds energy and opportunity, but housing and admin discipline still matter.",
  },
  "Ludwig Maximilian University of Munich": {
    band: "Prestige pick",
    strongestSubjects: ["Humanities", "Law", "Economics", "Data"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Munich carries strong brand power and a premium-cost reality.",
  },
  "University of Waterloo": {
    band: "Prestige pick",
    strongestSubjects: ["Computer Science", "Engineering", "Data", "Business"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Waterloo is a co-op and technical signal that families often treat seriously.",
  },
  "McMaster University": {
    band: "Balanced option",
    strongestSubjects: ["Health sciences", "Engineering", "Business", "Data"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Hamilton gives a more balanced cost conversation than the priciest urban cores.",
  },
  "University of Warwick": {
    band: "Prestige pick",
    strongestSubjects: ["Business", "Economics", "Finance", "Data"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Warwick is a strong brand for quantitative and business-minded applicants.",
  },
  "University of Leeds": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Business", "Social sciences", "Humanities"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "Leeds is often easier to justify than the highest-cost UK prestige hubs.",
  },
  "University of Sydney": {
    band: "Prestige pick",
    strongestSubjects: ["Business", "Law", "Engineering", "Data"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Sydney carries major brand value and a very serious cost story.",
  },
  "Australian National University": {
    band: "Balanced option",
    strongestSubjects: ["Policy", "Social sciences", "Economics", "Data"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "ANU feels especially strong for policy and research-minded applicants.",
  },
  "Carnegie Mellon University": {
    band: "Prestige pick",
    strongestSubjects: ["Computer Science", "AI", "Engineering", "Data"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "CMU is a top-end technical signal with a very selective feel.",
  },
  "Northeastern University": {
    band: "Balanced option",
    strongestSubjects: ["Business", "Computer Science", "Engineering", "Co-op driven tracks"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Northeastern is often evaluated through co-op and city-opportunity logic.",
  },
  "University of Wisconsin-Madison": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Business", "Policy", "Data"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Madison gives a respected public-university story without the same pressure as the biggest coastal hubs.",
  },
  "University of North Carolina at Chapel Hill": {
    band: "Prestige pick",
    strongestSubjects: ["Public Health", "Business", "Social sciences", "Data"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "UNC Chapel Hill is especially interesting when public health and broad public-university reputation both matter.",
  },
  "University of California, Los Angeles": {
    band: "Prestige pick",
    strongestSubjects: ["Engineering", "Business", "Data", "Social sciences"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "UCLA is a strong West Coast signal, but the city cost story is never small.",
  },
  "University of Florida": {
    band: "Value pick",
    strongestSubjects: ["Business", "Engineering", "Health", "Data"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Florida gives the US a more budget-aware public-university path than the coastal premium names.",
  },
  "University of Seoul": {
    band: "Balanced option",
    strongestSubjects: ["Policy", "Business", "Urban planning", "Social sciences"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Seoul city access matters here, but the public profile can feel more grounded than the flagship Seoul brands.",
  },
  "Chung-Ang University": {
    band: "Balanced option",
    strongestSubjects: ["Media", "Business", "Design", "Social sciences"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Chung-Ang is useful when applicants care about campus culture and Seoul visibility together.",
  },
  "University of Tsukuba": {
    band: "Value pick",
    strongestSubjects: ["Sciences", "Education", "Engineering", "Policy"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Tsukuba is a calmer Japan option when the student wants room to think, not just Tokyo pressure.",
  },
  "Tokyo Metropolitan University": {
    band: "Value pick",
    strongestSubjects: ["Engineering", "Data", "Urban studies", "Social sciences"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "This is a useful public Tokyo comparison when cost and city access both matter.",
  },
  "Osaka Metropolitan University": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Business", "Health", "Data"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Osaka gives a practical Japan story with a city profile many families can read clearly.",
  },
  "Tongji University": {
    band: "Balanced option",
    strongestSubjects: ["Engineering", "Urban planning", "Architecture", "Design"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Tongji is one of the easier China names to understand when architecture and engineering matter.",
  },
  "Renmin University of China": {
    band: "Prestige pick",
    strongestSubjects: ["Economics", "Law", "Policy", "Social sciences"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Renmin gives a strong policy and economics signal that families can usually judge quickly.",
  },
  "POSTECH": {
    band: "Prestige pick",
    strongestSubjects: ["Engineering", "Materials", "Science", "AI"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "POSTECH is a research-heavy choice for students prioritizing technical depth.",
  },
  "KAIST": {
    band: "Prestige pick",
    strongestSubjects: ["Engineering", "Computer Science", "AI", "Robotics"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "KAIST is one of the clearest technical signals in the Korea shortlists.",
  },
  "Waseda University": {
    band: "Balanced option",
    strongestSubjects: ["Business", "Social sciences", "Humanities", "International studies"],
    internationalStudentSignal: "Plenty of international students",
    cityAngle: "Waseda carries a broad brand signal and strong international-facing appeal.",
  },
  "Institute of Science Tokyo": {
    band: "Prestige pick",
    strongestSubjects: ["Engineering", "Computer Science", "Science", "AI"],
    internationalStudentSignal: "Adequate international student depth",
    cityAngle: "This is a top technical benchmark in a premium-cost city environment.",
  },
  "Wuhan University": {
    band: "Balanced option",
    strongestSubjects: ["Business", "Economics", "Engineering", "Law"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Wuhan gives China a large-university feel without always chasing the very top city premium.",
  },
  "Nanjing University": {
    band: "Value pick",
    strongestSubjects: ["Economics", "Engineering", "Social sciences", "Sciences"],
    internationalStudentSignal: "Adequate international student presence",
    cityAngle: "Nanjing is useful when students want a serious academic option with a more measured pressure profile.",
  },
};

function scoreLabel(score: number) {
  if (score >= 4) {
    return "Strong fit";
  }

  if (score >= 3) {
    return "Good fit";
  }

  if (score >= 2) {
    return "Possible but selective";
  }

  return "Use only with clear reason";
}

function getTrackOrDefault(trackValue?: string) {
  return (
    studyTracks.find((track) => track.slug === trackValue) ??
    studyTracks.find((track) => track.slug === defaultTrack)!
  );
}

function getPriorityOrDefault(priorityValue?: string) {
  return (
    priorityOptions.find((priority) => priority.slug === priorityValue) ??
    priorityOptions.find((priority) => priority.slug === defaultPriority)!
  );
}

export function normalizeTrack(trackValue?: string) {
  return getTrackOrDefault(trackValue).slug;
}

export function normalizePriority(priorityValue?: string) {
  return getPriorityOrDefault(priorityValue).slug;
}

export function normalizeLevel(levelValue?: string): StudyLevel {
  return studyLevels.find((level) => level === levelValue) ?? defaultLevel;
}

export function getStudyTrack(trackValue?: string) {
  return getTrackOrDefault(trackValue);
}

export function getStudyTracksForLevel(levelValue?: string) {
  const level = normalizeLevel(levelValue);

  return studyTracks.filter((track) => track.availableLevels.includes(level));
}

export function isTrackAvailableForLevel(
  trackValue: StudyTrackSlug | undefined,
  levelValue?: string,
) {
  if (!trackValue) {
    return false;
  }

  return getStudyTracksForLevel(levelValue).some((track) => track.slug === trackValue);
}

export function getPriorityOption(priorityValue?: string) {
  return getPriorityOrDefault(priorityValue);
}

function getActiveSubject(track: StudyTrack, subjectValue?: string) {
  return track.subjectExamples.includes(subjectValue ?? "") ? subjectValue ?? "" : "";
}

function getLevelAdjustment(
  destinationSlug: DestinationProfile["slug"],
  level: StudyLevel,
) {
  return levelAdjustments[level]?.[destinationSlug] ?? 0;
}

function getSubjectAdjustment(
  destinationSlug: DestinationProfile["slug"],
  track: StudyTrack,
  subjectValue?: string,
) {
  const activeSubject = getActiveSubject(track, subjectValue);

  if (!activeSubject) {
    return 0;
  }

  return exactSubjectAdjustments[track.slug]?.[activeSubject]?.[destinationSlug] ?? 0;
}

export function getCountryTrackInsight(
  destination: DestinationProfile,
  trackValue?: string,
  priorityValue?: string,
  levelValue?: string,
  subjectValue?: string,
): CountryTrackInsight {
  const track = getTrackOrDefault(trackValue);
  const priority = getPriorityOrDefault(priorityValue);
  const level = normalizeLevel(levelValue);
  const activeSubject = getActiveSubject(track, subjectValue);
  const baseScore = destinationTrackScores[destination.slug][track.slug];
  const levelAdjustment = getLevelAdjustment(destination.slug, level);
  const subjectAdjustment = getSubjectAdjustment(
    destination.slug,
    track,
    activeSubject,
  );
  const score = Math.max(
    1,
    Math.min(5, baseScore + levelAdjustment + subjectAdjustment),
  );
  const reality = countryRealities[destination.slug];
  const topSubjects =
    subjectHighlights[destination.slug]?.[track.slug] ??
    defaultTrackSubjects[track.slug];

  const summary =
    score >= 4
      ? `${destination.name} is one of the better places in this launch dataset for ${track.shortLabel.toLowerCase()} students who want a serious path without guessing blindly.`
      : score === 3
        ? `${destination.name} can work well for ${track.shortLabel.toLowerCase()} students, but the win usually comes from city choice, shortlist discipline, and budget honesty.`
        : score === 2
        ? `${destination.name} can still be worth considering for ${track.shortLabel.toLowerCase()}, but only when the student has a clear reason to choose it and a realistic plan.`
        : `${destination.name} is not the first path most Bangladeshi students should take for ${track.shortLabel.toLowerCase()} unless the fit is unusually strong.`;

  const levelLens =
    level === "Undergraduate"
      ? levelAdjustment > 0.15
        ? `${destination.name} looks more credible at undergraduate level than it does in a generic track-only ranking.`
        : levelAdjustment < -0.15
          ? `${destination.name} needs more caution at undergraduate level, so it should not be shortlisted on track reputation alone.`
          : `${destination.name} stays broadly usable at undergraduate level, but the exact course structure still matters.`
      : level === "Masters"
        ? levelAdjustment > 0.15
          ? `${destination.name} becomes more convincing once the shortlist is read through a master's-level lens.`
          : levelAdjustment < -0.15
            ? `${destination.name} is possible for master's study, but the level-specific advantage is weaker than the headline suggests.`
            : `${destination.name} remains broadly stable for master's-level shortlisting.`
        : level === "PhD"
          ? levelAdjustment > 0.15
            ? `${destination.name} gains credibility for PhD-style research planning and longer academic pathways.`
            : `${destination.name} can still work for PhD plans, but the research story needs closer checking than the track label alone implies.`
          : `${destination.name} is being read through a general level lens, so the shortlist stays conservative.`;

  const subjectLens = activeSubject
    ? subjectAdjustment > 0.2
      ? `${activeSubject} gives ${destination.name} an extra lift inside the ${track.shortLabel.toLowerCase()} lane.`
      : subjectAdjustment < -0.05
        ? `${activeSubject} is possible here, but it is not one of the sharper reasons to choose ${destination.name}.`
        : `${activeSubject} keeps ${destination.name} in play without changing the shortlist dramatically.`
    : `No exact subject is locked yet, so the app is ranking this at the ${track.shortLabel.toLowerCase()} lane level.`;

  const scholarshipLens =
    (scholarshipPracticalityScores[destination.slug] ?? 2) >= 3
      ? `Scholarship conversations make sense here for ${track.shortLabel.toLowerCase()}, but the total cost story still matters more than one good headline.`
      : `Scholarships matter a lot here because ${track.shortLabel.toLowerCase()} students should not assume the base path is automatically comfortable.`;

  return {
    track,
    fitBand: scoreLabel(score),
    score,
    topSubjects,
    summary,
    levelLens,
    subjectLens,
    scholarshipLens,
    priorityLens: reality.priorityLenses[priority.slug],
    familyLens: reality.familyAngle,
    outcomeLens: reality.outcomeLens,
    workLens: `${reality.workRules} ${reality.payRange}`,
    watchOut: reality.complianceRisk,
    decisionReasons: [
      `Base ${track.shortLabel.toLowerCase()} fit starts at ${scoreLabel(baseScore).toLowerCase()}.`,
      levelLens,
      subjectLens,
      reality.priorityLenses[priority.slug],
    ],
  };
}

export function getFamilySummary(
  destination: DestinationProfile,
  trackValue?: string,
): FamilySummary {
  const trackInsight = getCountryTrackInsight(destination, trackValue);
  const reality = countryRealities[destination.slug];

  return {
    headline: `${destination.name} is best treated as a ${trackInsight.fitBand.toLowerCase()} for ${trackInsight.track.shortLabel.toLowerCase()} students with a family budget lens.`,
    totalCostLabel: `Plan around BDT ${destination.annualCostBDT.annualLow.toLocaleString()} to ${destination.annualCostBDT.annualHigh.toLocaleString()} per year before you count on part-time work.`,
    workLabel: `${reality.workRules} ${reality.payRange}`,
    outcomeLabel: `${reality.outcomeLens} PR path: ${reality.prLens} Citizenship path: ${reality.citizenshipLens} Mobility after graduation: ${reality.mobilityLens}`,
    caution: reality.complianceRisk,
    nextStep:
      "Shortlist two or three universities only, then pressure-test the city cost and work reality before you fall in love with the ranking.",
  };
}

export function getDestinationOutcomeSnapshot(
  destination: DestinationProfile,
): DestinationOutcomeSnapshot {
  const reality = countryRealities[destination.slug];

  return {
    workRules: reality.workRules,
    payRange: reality.payRange,
    complianceRisk: reality.complianceRisk,
    outcomeLens: reality.outcomeLens,
    prLens: reality.prLens,
    citizenshipLens: reality.citizenshipLens,
    mobilityLens: reality.mobilityLens,
  };
}

export function getTopTracks(destinationSlug: DestinationProfile["slug"]) {
  const scoreMap = destinationTrackScores[destinationSlug];
  return [...studyTracks]
    .sort((left, right) => scoreMap[right.slug] - scoreMap[left.slug])
    .slice(0, 3);
}

export function buildUniversityDecisionCards(
  destination: DestinationProfile,
  trackValue?: string,
): UniversityDecisionCard[] {
  const track = getTrackOrDefault(trackValue);
  const reality = countryRealities[destination.slug];
  const low = destination.annualCostBDT.annualLow;
  const high = destination.annualCostBDT.annualHigh;
  const spread = Math.max(high - low, 300000);

  return destination.universities.map((university, index) => {
    const signal = universitySignals[university.name];
    const ratio =
      signal?.band === "Prestige pick"
        ? 0.82
        : signal?.band === "Balanced option"
          ? 0.62
          : 0.45;
    const estimatedFirstYear = Math.round(low + spread * ratio);
    const costLens = `First-year planning usually lands around BDT ${estimatedFirstYear.toLocaleString()} before city surprises and personal lifestyle choices.`;

    return {
      name: university.name,
      city: university.city,
      band:
        signal?.band ??
        (index === 0
          ? "Prestige pick"
          : index === 1
            ? "Balanced option"
            : "Value pick"),
      strongestSubjects:
        signal?.strongestSubjects ?? defaultTrackSubjects[track.slug],
      costLens,
      internationalStudentSignal:
        signal?.internationalStudentSignal ??
        "Adequate international student presence",
      partTimeReality: `${reality.workRules} ${signal?.cityAngle ?? university.note}`,
      outcomeLens: reality.outcomeLens,
      caution: reality.complianceRisk,
      note: university.note,
    };
  });
}

export function getRankedDestinationMatches(
  destinations: DestinationProfile[],
  trackValue?: string,
  priorityValue?: string,
  budget = 0,
  levelValue?: string,
  subjectValue?: string,
): DestinationDecisionMatch[] {
  const priority = getPriorityOrDefault(priorityValue);

  return destinations
    .map((destination) => {
      const insight = getCountryTrackInsight(
        destination,
        trackValue,
        priorityValue,
        levelValue,
        subjectValue,
      );
      const fitsBudget =
        budget === 0 || destination.annualCostBDT.annualLow <= budget;
      const withinBudget =
        budget > 0 && destination.annualCostBDT.annualHigh <= budget;
      const budgetBonus =
        priority.slug === "affordability"
          ? withinBudget
            ? 14
            : fitsBudget
              ? 7
              : 0
          : withinBudget
            ? 6
            : fitsBudget
              ? 3
              : 0;
      const lowCostBonus =
        destination.annualCostBDT.annualLow <= 2200000
          ? priority.slug === "affordability"
            ? 6
            : 2
          : destination.annualCostBDT.annualLow <= 2800000 &&
              priority.slug === "affordability"
            ? 2
            : 0;
      const scholarshipBonus =
        priority.slug === "scholarships"
          ? (scholarshipPracticalityScores[destination.slug] ?? 2) * 4
          : 0;
      const priorityBonus =
        priority.slug === "scholarships"
          ? 0
          : (priorityDecisionBoosts[priority.slug]?.[destination.slug] ?? 0) * 3;
      const score =
        insight.score * 10 + budgetBonus + lowCostBonus + scholarshipBonus + priorityBonus;

      return {
        destination,
        insight,
        fitsBudget,
        withinBudget,
        score,
      };
    })
    .sort((left, right) => right.score - left.score);
}
