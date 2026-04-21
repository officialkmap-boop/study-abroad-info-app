import {
  buildUniversityDecisionCards,
  getCountryTrackInsight,
  getDestinationOutcomeSnapshot,
  getFamilySummary,
  normalizeTrack,
  type StudyTrackSlug,
} from "@/lib/decision-data";
import {
  destinationProfiles,
  getDestinationBySlug,
  getScholarshipsForDestination,
  type DestinationProfile,
  type EvidenceQuote,
  type SourceRecord,
} from "@/lib/site-data";
import { getOfficialSourceCardsForDestination } from "@/lib/external-source-snapshots";
import {
  getCommunitySourceCards,
  getResolvedCityRealitySnapshot,
  getResolvedUniversityRankingSnapshot,
} from "@/lib/university-enrichment";
import { getUniversityCommunityInsight } from "@/lib/university-community-insights";
import { getUniversityOfficialInsight } from "@/lib/university-official-insights";
import { getUniversityScholarshipInsight } from "@/lib/university-scholarship-insights";
import { getUniversityTrackOfficialInsight } from "@/lib/university-track-official-insights";

export type UniversityProfile = {
  slug: string;
  name: string;
  city: string;
  destinationSlug: DestinationProfile["slug"];
  destinationName: string;
  region: string;
  track: StudyTrackSlug;
  band: "Prestige pick" | "Balanced option" | "Value pick";
  institutionType: "Public" | "Private";
  strongestSubjects: string[];
  internationalStudentSignal: string;
  rankingLens: string;
  rankingLabel: string;
  rankingSnapshotLabel: string;
  rankingFallbackLabel?: string;
  rankingSourceLine: string;
  rankingBenchmarkHeadline: string;
  rankingBadges: string[];
  programStrength: string;
  verdict: string;
  bestFor: string;
  avoidIf: string;
  totalCostLabel: string;
  livingCostLabel: string;
  scholarshipCompetitiveness: string;
  workLens: string;
  legalWorkSnapshot: string;
  hourlyPaySnapshot: string;
  scholarshipLens: string;
  scholarshipRealityHeadline: string;
  scholarshipPlaybook: string[];
  scholarshipSourceCards: SourceRecord[];
  familyLens: string;
  outcomeLens: string;
  prPathLabel: string;
  citizenshipPathLabel: string;
  mobilityLabel: string;
  languageReality: string;
  applicationReality: string;
  housingReality: string;
  afterGradAngle: string;
  locationLine: string;
  weatherSummary: string;
  cityKnownFor: string;
  cityWorkMarket: string;
  cityHook: string;
  communityPulse: string;
  communityHighlights: string[];
  communitySourceCards: SourceRecord[];
  caution: string;
  decisionChecklist: string[];
  note: string;
  sourceCards: SourceRecord[];
  evidence: EvidenceQuote[];
};

type UniversityFieldNote = {
  institutionType: "Public" | "Private";
  rankingLabel: string;
  languageReality: string;
  applicationReality: string;
  housingReality: string;
  afterGradAngle: string;
};

const universityFieldNotes: Record<string, UniversityFieldNote> = {
  "Technical University of Munich": {
    institutionType: "Public",
    rankingLabel: "Global flagship signal for engineering and applied tech.",
    languageReality:
      "English study routes exist, but everyday life and a stronger work outcome still reward real German ability.",
    applicationReality:
      "This is a high-ambition shortlist item. Students should apply only if the academic fit and document quality are both strong.",
    housingReality:
      "Munich is one of the hardest housing markets in this seed set, so city cost pressure needs to be treated seriously from day one.",
    afterGradAngle:
      "Very strong for students who combine the degree with internships, employer exposure, and language growth.",
  },
  "RWTH Aachen University": {
    institutionType: "Public",
    rankingLabel: "European technical heavyweight with strong engineering credibility.",
    languageReality:
      "Students can enter through English-friendly paths, but German still matters for smoother work integration.",
    applicationReality:
      "Best treated as a technical-first application where program fit matters more than broad prestige chasing.",
    housingReality:
      "Aachen is usually more manageable than Munich, which helps the total family budget story.",
    afterGradAngle:
      "Strong for engineering and industrial profiles that turn study into practical work exposure early.",
  },
  "University of Freiburg": {
    institutionType: "Public",
    rankingLabel: "Well-regarded research public with calmer value positioning.",
    languageReality:
      "The academic path can be approachable, but daily life still feels better when the student invests in German.",
    applicationReality:
      "Useful when the student wants a serious option without entering the most expensive or loudest city race.",
    housingReality:
      "The city still needs planning, but the money story usually feels calmer than Germany's premium-cost hotspots.",
    afterGradAngle:
      "Works best for students who value academic quality and can build a realistic city-level work plan.",
  },
  "Freie Universität Berlin": {
    institutionType: "Public",
    rankingLabel: "Humanities and social-science reference point with strong Berlin visibility.",
    languageReality:
      "English-taught study can work, but Berlin life gets easier when the student is ready to pick up real German quickly.",
    applicationReality:
      "Best treated as a fit-based application for students who actually want Berlin, not just the city name on a brochure.",
    housingReality:
      "Berlin gives more opportunity than some quieter cities, but housing still needs early attention.",
    afterGradAngle:
      "Strongest for students who want humanities, policy, or social-science work that can benefit from a global city setting.",
  },
  "University of Bonn": {
    institutionType: "Public",
    rankingLabel: "Serious German public option with a strong economics and math feel.",
    languageReality:
      "Students can get started in English-friendly environments, but local German still improves the day-to-day and work story.",
    applicationReality:
      "Useful when the student wants a focused academic path rather than a prestige chase across the loudest cities.",
    housingReality:
      "Bonn usually feels a little steadier than the most expensive German hotspots.",
    afterGradAngle:
      "Works well for economics and policy-minded students who want a calm but serious academic setup.",
  },
  "University of Cologne": {
    institutionType: "Public",
    rankingLabel: "Broad, respected public university with strong city access and business appeal.",
    languageReality:
      "English can get the student through the admission stage, but local language still matters once work and daily life take over.",
    applicationReality:
      "A good choice when the field fit is clear and the student wants a large, credible public university.",
    housingReality:
      "Cologne keeps the city story lively, but it still needs to be read as part of the full budget.",
    afterGradAngle:
      "Works for students who want business, economics, or social-science exposure with a visible urban context.",
  },
  "Karlsruhe Institute of Technology": {
    institutionType: "Public",
    rankingLabel: "Technical heavyweight with an engineering-first reputation.",
    languageReality:
      "German remains helpful for life and work outside the classroom, even when the program itself is English-friendly.",
    applicationReality:
      "Best for students who already know they want a technical route and are not just collecting big names.",
    housingReality:
      "The city is usually easier to justify than the most expensive German hubs, but planning still matters.",
    afterGradAngle:
      "Strongest for engineering, computing, and applied science students who want a clear technical signal.",
  },
  "Heidelberg University": {
    institutionType: "Public",
    rankingLabel: "Historic academic brand with broad research visibility.",
    languageReality:
      "Students should still expect daily-life German to matter, even if the study path starts in English.",
    applicationReality:
      "Good for applicants who want academic depth and a university with long-standing recognition.",
    housingReality:
      "Heidelberg is attractive, but the city budget still needs to be checked against the family plan.",
    afterGradAngle:
      "Particularly compelling for research-oriented students who value academic reputation and city quality together.",
  },
  "University of Alberta": {
    institutionType: "Public",
    rankingLabel: "High-trust public university with strong mainstream recognition in Canada.",
    languageReality:
      "English removes one barrier, but job outcomes still depend on local experience and city-level competition.",
    applicationReality:
      "A strong target when the student wants a recognizable Canadian public option without defaulting to Toronto.",
    housingReality:
      "Edmonton usually keeps rent pressure more manageable than Canada's hottest big-city markets.",
    afterGradAngle:
      "Good for students who want a clearer employability path and are willing to build the local network patiently.",
  },
  "York University": {
    institutionType: "Public",
    rankingLabel: "Well-known large public with broad international visibility.",
    languageReality:
      "English helps, but the real pressure point is standing out in a large, competitive city ecosystem.",
    applicationReality:
      "Makes sense when the student wants breadth and city opportunity, but only after the total Toronto cost is accepted honestly.",
    housingReality:
      "Toronto adds the biggest cost warning in Canada's seed set, especially around rent and day-to-day survival.",
    afterGradAngle:
      "Can work well for business and broad professional tracks if the student starts building employability early.",
  },
  "Memorial University of Newfoundland": {
    institutionType: "Public",
    rankingLabel: "Value-driven public choice rather than a pure prestige play.",
    languageReality:
      "English keeps access simple, but students should still check how comfortable they feel in a smaller local environment.",
    applicationReality:
      "A strong option when the student is actively choosing value instead of trying to imitate the biggest-city shortlist.",
    housingReality:
      "Usually calmer than Canada's premium markets, which is why value-focused families keep this kind of option alive.",
    afterGradAngle:
      "Works best when the student accepts the trade-off: lower pressure on cost, less instant big-city brand aura.",
  },
  "University of Ottawa": {
    institutionType: "Public",
    rankingLabel: "Policy-friendly public with a strong bilingual-city context.",
    languageReality:
      "English and French both matter in the city, but English study access is usually straightforward.",
    applicationReality:
      "A practical public option when the student wants law, policy, or social-science fit without Toronto-level cost pressure.",
    housingReality:
      "Ottawa generally feels easier to justify than Canada's largest metro premium markets.",
    afterGradAngle:
      "Good for students who want a civic, policy, or professional route with a stable city story.",
  },
  "Queen's University": {
    institutionType: "Public",
    rankingLabel: "Prestige-aware Canadian public with a serious professional reputation.",
    languageReality:
      "English keeps the path accessible, but the value still depends on field fit and the student's follow-through.",
    applicationReality:
      "Useful when the family wants a serious Canadian brand without moving straight to the most expensive city hubs.",
    housingReality:
      "Kingston is often easier to defend than Toronto or Vancouver in a family budget conversation.",
    afterGradAngle:
      "Particularly strong for students who want business, engineering, or broadly respected professional pathways.",
  },
  "University of Birmingham": {
    institutionType: "Public",
    rankingLabel: "Strong UK brand without requiring a London-level budget.",
    languageReality:
      "English removes a major barrier, so the decision turns more on budget and outcome logic than on language adaptation.",
    applicationReality:
      "A strong UK target when the student wants reputation, but should still be filtered through one-year cost realism.",
    housingReality:
      "Birmingham can feel more balanced than London, but the money story still needs to be read in full BDT terms.",
    afterGradAngle:
      "Good fit for students who want a branded UK degree and can move quickly into employability planning.",
  },
  "University of Sheffield": {
    institutionType: "Public",
    rankingLabel: "Respected student-city option with a balanced reputation profile.",
    languageReality:
      "English keeps the academic path straightforward; the bigger question is whether the city and field support the outcome you want.",
    applicationReality:
      "Often a sensible alternative when a student wants UK credibility without paying only for a louder city name.",
    housingReality:
      "Usually more manageable than the UK's highest-pressure markets, which can improve the overall value story.",
    afterGradAngle:
      "Strongest when the subject has a clear employability route and the student is realistic about post-study hustle.",
  },
  "University of Glasgow": {
    institutionType: "Public",
    rankingLabel: "Recognizable UK university with better value appeal than southern premium cities.",
    languageReality:
      "English lowers the entry barrier, though students should still think hard about whether the field offers enough job traction afterward.",
    applicationReality:
      "Good when the family wants a UK brand but needs the shortlist to stay more grounded on cost.",
    housingReality:
      "Glasgow often feels like a sharper value conversation than London or other southern premium hubs.",
    afterGradAngle:
      "Most convincing when the degree choice is connected to a practical post-study plan rather than general brand admiration.",
  },
  "University College London": {
    institutionType: "Public",
    rankingLabel: "London flagship with strong subject breadth and heavy international pull.",
    languageReality:
      "English is enough for entry, but London life still demands a serious budget and a steady work plan.",
    applicationReality:
      "Best when the student wants a London signal and can defend the cost story clearly.",
    housingReality:
      "London keeps housing and day-to-day spending in the foreground, so optimism should be matched with numbers.",
    afterGradAngle:
      "Very strong for students who want the brand and can turn that into a real academic or professional edge.",
  },
  "Imperial College London": {
    institutionType: "Public",
    rankingLabel: "Top-end technical and quantitative benchmark in the UK.",
    languageReality:
      "English access is not the issue; the harder part is surviving the academic and financial intensity of London.",
    applicationReality:
      "A high-ambition target that makes the most sense for engineering and science-heavy profiles.",
    housingReality:
      "The London cost story is serious here and should be treated as part of the application decision, not after it.",
    afterGradAngle:
      "Excellent when the student wants technical prestige and can carry the pressure that comes with it.",
  },
  "Monash University": {
    institutionType: "Public",
    rankingLabel: "Big-brand Australian university with strong international recognition.",
    languageReality:
      "English helps, but the real challenge is making the Melbourne cost and opportunity balance work in your favor.",
    applicationReality:
      "Best for students who knowingly want a premium Australian option and can justify the cost with stronger career intent.",
    housingReality:
      "Melbourne raises both the brand and rent conversation immediately, so the family budget must be robust.",
    afterGradAngle:
      "Strong for students aiming at applied, technical, or health-linked outcomes and willing to compete in a big-city market.",
  },
  "University of Adelaide": {
    institutionType: "Public",
    rankingLabel: "Strong public option with a calmer cost-and-settlement profile than the most expensive Australian cities.",
    languageReality:
      "English simplifies daily life, making the question more about value and destination fit than language adaptation.",
    applicationReality:
      "A serious option when the student wants Australia but needs a more measured cost story.",
    housingReality:
      "Adelaide usually softens the city-pressure conversation compared with Sydney or Melbourne.",
    afterGradAngle:
      "Works well for students who want a practical Australian path without starting from the highest urban cost base.",
  },
  "Queensland University of Technology": {
    institutionType: "Public",
    rankingLabel: "Applied, employability-oriented option rather than a pure prestige purchase.",
    languageReality:
      "English keeps the environment accessible, so the decision turns on field fit and whether Brisbane suits the budget.",
    applicationReality:
      "Strong for students who care about practical delivery and employability over pure academic aura.",
    housingReality:
      "Brisbane can feel more workable than Australia's most premium markets, though it still needs a disciplined budget.",
    afterGradAngle:
      "Best for students chasing a practical, work-oriented education with a more measured price tag.",
  },
  "University of Technology Sydney": {
    institutionType: "Public",
    rankingLabel: "Applied Sydney option with strong industry-facing appeal.",
    languageReality:
      "English keeps the classroom path straightforward, but Sydney life still pushes the budget to stay honest.",
    applicationReality:
      "A strong fit when the student wants industry relevance and a modern urban university feel.",
    housingReality:
      "Sydney is expensive, so the city-cost line needs to be taken seriously even for applied options.",
    afterGradAngle:
      "Good for students who want a practical path in a globally readable city market.",
  },
  "Deakin University": {
    institutionType: "Public",
    rankingLabel: "Practical Australian public with a value-aware reputation.",
    languageReality:
      "English access is simple; the bigger question is whether the student wants a more measured city-cost story.",
    applicationReality:
      "A useful option when the family wants Australia but needs a calmer affordability conversation.",
    housingReality:
      "Deakin usually offers a more manageable budget story than the flashiest metro hubs.",
    afterGradAngle:
      "Best when practical delivery and cost control matter more than chasing the loudest brand.",
  },
  "Arizona State University": {
    institutionType: "Public",
    rankingLabel: "Large US public with strong applied ecosystem and broad global familiarity.",
    languageReality:
      "English removes one friction point, but the bigger challenge is funding strength and a clear employability plan.",
    applicationReality:
      "A strong application target when the student wants scale and flexibility, but only if funding is not shaky.",
    housingReality:
      "The cost is not New York-level, but US tuition plus living still makes this a serious money decision.",
    afterGradAngle:
      "Works well for students who can turn a broad US ecosystem into internships, projects, and employer signal.",
  },
  "University of Illinois Chicago": {
    institutionType: "Public",
    rankingLabel: "Practical urban public with stronger city-based opportunity than many quieter US options.",
    languageReality:
      "English helps, but the city environment means students need to be intentional about cost and focus.",
    applicationReality:
      "Useful when the student wants a city-based US public and can justify the cost against outcome upside.",
    housingReality:
      "Chicago keeps opportunity visible, but it also keeps rent and day-to-day spending pressure high.",
    afterGradAngle:
      "Strongest for students who can leverage the city ecosystem for practical exposure rather than just classroom value.",
  },
  "University of Texas at Arlington": {
    institutionType: "Public",
    rankingLabel: "Value-aware US public entry point with strong practical appeal in technical fields.",
    languageReality:
      "English keeps the environment accessible, which helps the student focus on value and career positioning.",
    applicationReality:
      "A smarter fit for families that want the US conversation without automatically buying the loudest brand.",
    housingReality:
      "Texas can soften the overall cost story compared with some other US markets, though tuition still matters.",
    afterGradAngle:
      "A practical route when the student wants the US and is willing to optimize for value rather than status alone.",
  },
  "Seoul National University": {
    institutionType: "Public",
    rankingLabel: "Elite flagship with very strong academic and signalling power in South Korea.",
    languageReality:
      "Program access can be manageable, but better work and day-to-day adaptation usually still depend on Korean ability.",
    applicationReality:
      "This is an ambition-heavy shortlist item and should be pursued only when the student knows why this environment fits them.",
    housingReality:
      "Seoul combines brand power with heavy city pressure, so scholarship and budget discipline both matter.",
    afterGradAngle:
      "Strong for technical and policy-facing students who are comfortable with a structured, high-pressure environment.",
  },
  "Korea University": {
    institutionType: "Private",
    rankingLabel: "Prestigious Korean brand with strong recognition in business and international-facing tracks.",
    languageReality:
      "Program routes may be accessible, but broader work and social integration still reward Korean ability.",
    applicationReality:
      "A strong option when the student wants Seoul prestige and understands the adaptation cost that comes with it.",
    housingReality:
      "Seoul keeps both the opportunity and the monthly pressure high, which means the total plan must stay realistic.",
    afterGradAngle:
      "Best for students who want a visible Korean brand and are intentional about language and outcome planning.",
  },
  "Kyungpook National University": {
    institutionType: "Public",
    rankingLabel: "Value-conscious public route with technical credibility outside the most crowded city race.",
    languageReality:
      "Language still matters, but a less premium city can make adaptation and budgeting feel calmer.",
    applicationReality:
      "Good for students who care more about scholarship/value logic than a capital-city badge.",
    housingReality:
      "A softer city-cost environment helps keep the total South Korea story more believable.",
    afterGradAngle:
      "Works when the student is choosing South Korea for technical strength and affordability, not only for prestige.",
  },
  "Lund University": {
    institutionType: "Public",
    rankingLabel: "Well-known international-facing Swedish university with strong cross-border visibility.",
    languageReality:
      "English-friendly study is a real strength, though long-term work outcomes still improve when the student engages with Swedish.",
    applicationReality:
      "A compelling target when the student wants Sweden's academic environment and can face the cost honestly.",
    housingReality:
      "Lund is not the heaviest Swedish cost story, but it is still not a destination to romanticize financially.",
    afterGradAngle:
      "Strong for internationally minded students in engineering, business, and sustainability-linked paths.",
  },
  "KTH Royal Institute of Technology": {
    institutionType: "Public",
    rankingLabel: "Technical flagship with high signalling power in Sweden's innovation-heavy ecosystem.",
    languageReality:
      "English-friendly academics help at entry, but better job integration still improves with Swedish.",
    applicationReality:
      "A strong target for engineering and tech-minded students who can justify Stockholm's premium pressure.",
    housingReality:
      "Stockholm is one of the clearest cost-pressure environments in the current seed set.",
    afterGradAngle:
      "Very attractive for technical students if the budget and city adaptation story are honest from the start.",
  },
  "Uppsala University": {
    institutionType: "Public",
    rankingLabel: "Historic Swedish public with broad academic respect and a calmer value profile than Stockholm-led choices.",
    languageReality:
      "English can carry the study path, but local language still matters more when the conversation turns to longer-term work.",
    applicationReality:
      "Useful for students who want strong Swedish academic credibility without paying only for the capital-city brand.",
    housingReality:
      "Usually a more balanced cost conversation than the most premium Swedish metro path.",
    afterGradAngle:
      "Best for students who want a serious academic environment and are willing to think carefully about the longer-term work plan.",
  },
  "Umea University": {
    institutionType: "Public",
    rankingLabel: "Value-oriented Swedish university with broad academic appeal.",
    languageReality:
      "English support is strong, but the student should still think ahead about longer-term work and language fit.",
    applicationReality:
      "Useful when the budget story matters as much as the academic story.",
    housingReality:
      "Umea can feel calmer than Stockholm for families trying to keep monthly pressure under control.",
    afterGradAngle:
      "Works best for students who want value and a steady academic setting.",
  },
  "Karolinska Institutet": {
    institutionType: "Public",
    rankingLabel: "Medical and health-science flagship with major international pull.",
    languageReality:
      "English access helps academically, but health settings and work integration still benefit from Swedish.",
    applicationReality:
      "Best for applicants with serious health-science ambition and a willingness to handle Stockholm pressure.",
    housingReality:
      "Stockholm keeps the budget conversation visible even when the university brand is very strong.",
    afterGradAngle:
      "Very strong for medicine-adjacent, public health, and biomedical profiles.",
  },
  "University of Borås": {
    institutionType: "Public",
    rankingLabel: "Applied Swedish public with a value-aware feel.",
    languageReality:
      "English-friendly study is helpful, though the student should still look ahead to Swedish for longer-term work.",
    applicationReality:
      "A practical option when design, textiles, or applied study fit the plan better than name chasing.",
    housingReality:
      "Borås keeps the cost story more grounded than Stockholm-led options.",
    afterGradAngle:
      "Good for students who want applied programs and a calmer city budget.",
  },
  "University of Tokyo": {
    institutionType: "Public",
    rankingLabel: "Japan's strongest global flagship signal in this seed set.",
    languageReality:
      "English-friendly academic access exists, but deeper work and social integration still reward Japanese ability strongly.",
    applicationReality:
      "A high-ambition target that makes most sense for students who explicitly want elite academic signal in Japan.",
    housingReality:
      "Tokyo immediately raises the cost story, so the student should not let brand excitement hide the financial reality.",
    afterGradAngle:
      "Excellent for high-end technical and research profiles that can handle a disciplined, premium environment.",
  },
  "Kyoto University": {
    institutionType: "Public",
    rankingLabel: "Top-tier Japanese academic brand with a strong research-first reputation.",
    languageReality:
      "Academically accessible for some programs, but long-term comfort and work outcomes still improve with Japanese ability.",
    applicationReality:
      "Best for students who want Japan's higher-end academic quality without centering the entire dream on Tokyo.",
    housingReality:
      "Still serious, but the cost pressure usually feels more contained than Tokyo's premium intensity.",
    afterGradAngle:
      "A strong fit for disciplined academic profiles, especially in engineering, sciences, and policy-oriented tracks.",
  },
  "Osaka University": {
    institutionType: "Public",
    rankingLabel: "Strong Japanese public with a more balanced cost-and-brand conversation.",
    languageReality:
      "English routes can work, but Japanese remains important once the question shifts toward work and local ease.",
    applicationReality:
      "A smart option when the student wants serious Japanese quality without paying only for the highest prestige premium.",
    housingReality:
      "Usually a more balanced urban-cost story than Tokyo, though still not something to underestimate.",
    afterGradAngle:
      "Good for technical and applied students who want quality with a somewhat more manageable city story.",
  },
  "Tsinghua University": {
    institutionType: "Public",
    rankingLabel: "Top-end Chinese flagship with elite engineering and policy signal.",
    languageReality:
      "English-access options help, but the wider environment still becomes easier when the student is open to Chinese-language adaptation.",
    applicationReality:
      "An ambitious target best suited to students who know exactly why they want this level of academic brand.",
    housingReality:
      "Beijing keeps the prestige and pressure together, so scholarship logic matters a lot.",
    afterGradAngle:
      "Very strong for high-end technical students, especially those thinking beyond only one-country outcomes.",
  },
  "Shanghai Jiao Tong University": {
    institutionType: "Public",
    rankingLabel: "High-signal Chinese technical and business-facing institution with major city visibility.",
    languageReality:
      "Program access can be workable, but city life and deeper work opportunity still improve with language adaptation.",
    applicationReality:
      "A strong application target when the student wants a major-city China route and can carry the pace and cost.",
    housingReality:
      "Shanghai combines strong energy with strong monthly cost pressure, so the budget story should stay visible.",
    afterGradAngle:
      "Attractive for students who want China as both a technical and career platform, not only a tuition decision.",
  },
  "Xiamen University": {
    institutionType: "Public",
    rankingLabel: "Value-conscious Chinese option with visible quality and a softer pressure profile.",
    languageReality:
      "Students still need to think about local adaptation, but the overall environment can feel less intense than the biggest city race.",
    applicationReality:
      "Very interesting when the family wants a scholarship-aware China option with lower emotional and financial noise.",
    housingReality:
      "A more manageable city story can make the full budget conversation feel more realistic.",
    afterGradAngle:
      "Works best for students who want China for value and academic variety rather than only top-brand chasing.",
  },
  "University of Wisconsin-Madison": {
    institutionType: "Public",
    rankingLabel: "Respected Big Ten public with a serious academic reputation.",
    languageReality:
      "English keeps the study path accessible, but local internships and work outcomes still need a clear plan.",
    applicationReality:
      "A solid target when the student wants a credible public university without buying the most expensive coastal brand.",
    housingReality:
      "Madison usually feels easier to defend than the US's biggest metro-pressure markets.",
    afterGradAngle:
      "Works well for engineering, policy, and business students who want a practical public-university route.",
  },
  "University of North Carolina at Chapel Hill": {
    institutionType: "Public",
    rankingLabel: "High-trust public with especially strong public-health visibility.",
    languageReality:
      "English keeps the classroom story simple, though the long-term work story still depends on effort and fit.",
    applicationReality:
      "A smart choice when public health or broad public reputation matters more than chasing the loudest private-brand signal.",
    housingReality:
      "Chapel Hill usually feels like a more measured cost conversation than the biggest US metro hubs.",
    afterGradAngle:
      "Particularly convincing for public health, social sciences, and broadly applied professional paths.",
  },
  "University of California, Los Angeles": {
    institutionType: "Public",
    rankingLabel: "West Coast flagship with a very strong subject and reputation signal.",
    languageReality:
      "English makes the academic path accessible, but the city cost and competition still deserve respect.",
    applicationReality:
      "A serious ambition pick that should be justified by subject fit, not just fame.",
    housingReality:
      "Los Angeles keeps the cost conversation loud, so the family budget has to be ready for it.",
    afterGradAngle:
      "Very strong for students who want broad prestige and a West Coast career edge.",
  },
  "University of Florida": {
    institutionType: "Public",
    rankingLabel: "Broad public option with a more budget-aware US story.",
    languageReality:
      "English is enough for the degree path, but local opportunity still has to be built deliberately.",
    applicationReality:
      "A useful value-oriented route when the student wants a solid US public without coastal premium pricing.",
    housingReality:
      "Florida usually gives a friendlier cost narrative than the most expensive US metro hubs.",
    afterGradAngle:
      "Good for students who want a practical public route and can build career traction on purpose.",
  },
  "University of Seoul": {
    institutionType: "Public",
    rankingLabel: "Public Seoul option with a grounded city-and-policy feel.",
    languageReality:
      "English can support the academic path, but day-to-day Seoul life still rewards Korean ability.",
    applicationReality:
      "Useful when the student wants Seoul access without automatically buying the loudest prestige signal.",
    housingReality:
      "Seoul remains expensive, but a public-city profile can still feel easier to defend than the biggest flagship brands.",
    afterGradAngle:
      "Works well for policy, business, and urban-minded students who want city access without overpaying for aura.",
  },
  "Chung-Ang University": {
    institutionType: "Private",
    rankingLabel: "International-facing Seoul university with strong media and business appeal.",
    languageReality:
      "English routes can work, but the city and work reality still improve with Korean ability.",
    applicationReality:
      "A useful comparison point when campus culture and Seoul visibility both matter.",
    housingReality:
      "Seoul cost pressure is still real, so the student should not separate the campus from the city budget.",
    afterGradAngle:
      "Especially relevant for media, business, and design-minded applicants who want Seoul exposure.",
  },
  "University of Tsukuba": {
    institutionType: "Public",
    rankingLabel: "Calmer Japanese public with a serious academic tone.",
    languageReality:
      "English access can help, but Japanese still matters for long-term comfort and work integration.",
    applicationReality:
      "Useful when the student wants room to think and a less overwhelming city than Tokyo.",
    housingReality:
      "Tsukuba can feel more manageable than the biggest metro environments in Japan.",
    afterGradAngle:
      "Works well for students who want a serious academic base without constant city pressure.",
  },
  "Tokyo Metropolitan University": {
    institutionType: "Public",
    rankingLabel: "Public Tokyo option with a more value-aware profile.",
    languageReality:
      "English helps at entry, but Tokyo life still rewards Japanese and a disciplined routine.",
    applicationReality:
      "A useful comparison when students want a Tokyo address but need a more measured budget story.",
    housingReality:
      "Tokyo keeps the cost line serious even in a public-university frame.",
    afterGradAngle:
      "Good for students who want urban Japan access and can accept the pressure that comes with it.",
  },
  "Osaka Metropolitan University": {
    institutionType: "Public",
    rankingLabel: "Practical Osaka option with a city-based public-university feel.",
    languageReality:
      "English can get the student started, but local language still improves daily life and work prospects.",
    applicationReality:
      "Useful when the family wants strong city access without Tokyo's heaviest pricing.",
    housingReality:
      "Osaka usually reads as a more manageable city story than Tokyo.",
    afterGradAngle:
      "Strong for students who want a practical Japanese urban path with decent breathing room.",
  },
  "Tongji University": {
    institutionType: "Public",
    rankingLabel: "Shanghai technical and design-oriented benchmark with strong urban visibility.",
    languageReality:
      "English support can help, but city life and work opportunities still improve with language adaptation.",
    applicationReality:
      "A good fit when engineering, architecture, or urban planning is the main reason to look at China.",
    housingReality:
      "Shanghai cost is serious, so this should stay in the budget conversation from the start.",
    afterGradAngle:
      "Most compelling for technical and built-environment profiles that can use the city ecosystem well.",
  },
  "Renmin University of China": {
    institutionType: "Public",
    rankingLabel: "Policy and economics-heavy Chinese flagship with strong reputation value.",
    languageReality:
      "English access can exist, but the broader environment still rewards Chinese-language confidence.",
    applicationReality:
      "A serious choice when the student wants economics, law, or policy with a top-city signal.",
    housingReality:
      "Beijing cost and pressure both stay visible, so scholarship and timing matter a lot.",
    afterGradAngle:
      "Particularly strong for students who want policy, economics, or legal-social pathways with brand weight.",
  },
};

const privateUniversityNames = new Set([
  "Carnegie Mellon University",
  "Northeastern University",
  "POSTECH",
  "Waseda University",
]);

function getScholarshipStrategy(
  destination: DestinationProfile,
  universityName: string,
  band: UniversityProfile["band"],
  trackLabel: string,
  city: string,
) {
  const scholarshipRoutes = getScholarshipsForDestination(destination.slug).slice(0, 2);
  const routeNames = scholarshipRoutes.map((route) => route.name).join(" and ");

  const countryHeadlineByDestination: Record<DestinationProfile["slug"], string> = {
    germany:
      "For Germany, the scholarship question is usually living-cost support and timing discipline, not a fantasy full ride from the university itself.",
    canada:
      "For Canada, the realistic game is usually entrance awards, faculty scholarships, and keeping the full city-cost plan viable even without a giant funding win.",
    uk:
      "For the UK, partial tuition relief can help, but the real test is whether the student can still survive the one-year cost story after the award is applied.",
    australia:
      "For Australia, merit awards can move the tuition line, but rent and daily life still decide whether the plan stays comfortable.",
    usa:
      "For the US, scholarship logic varies sharply by institution type and level, so the safer assumption is to treat aid as support, not rescue.",
    "south-korea":
      "For South Korea, university merit awards can be meaningful, but continuation conditions and GPA pressure matter more than students first assume.",
    sweden:
      "For Sweden, tuition waivers and high-trust funding routes matter much more than small symbolic awards.",
    japan:
      "For Japan, the strong routes usually come from government-linked or university-linked aid, but paperwork and timing can quietly decide the outcome.",
    china:
      "For China, university and government-linked scholarships can genuinely change the economics, which is why scholarship fit matters more here than in many other destinations.",
  };

  const bandLine =
    band === "Prestige pick"
      ? `${universityName} still needs a family that can absorb the plan even if the scholarship comes in partial or late.`
      : band === "Balanced option"
        ? `${universityName} becomes much more attractive when a partial award brings the total pressure down without forcing the family into wishful thinking.`
        : `${universityName} is exactly the kind of option where even a modest award can change the whole cost-benefit picture.`;

  const playbookByDestination: Record<DestinationProfile["slug"], string[]> = {
    germany: [
      `Prioritize ${routeNames || "DAAD-style living support"} early, because deadline discipline usually matters more than chasing many weak options.`,
      `Pressure-test whether ${city} still works even if the scholarship only reduces living pressure rather than making the degree free.`,
      `For ${trackLabel.toLowerCase()} applicants, scholarship strength looks best when the profile is academically sharp and documents are submission-ready early.`,
    ],
    canada: [
      `Treat ${routeNames || "entrance and faculty awards"} as helpful leverage, not a substitute for a stable first-year budget.`,
      `Check whether the award is automatic, merit-based, or application-based before assuming it is realistically reachable.`,
      `For ${trackLabel.toLowerCase()} applicants, the stronger move is usually combining scholarship attempts with a city-cost plan that survives without a miracle outcome.`,
    ],
    uk: [
      `Use ${routeNames || "country and university scholarship routes"} to reduce tuition pressure, but calculate the post-award BDT total before emotionally committing.`,
      `If the student is choosing the UK for a one-year master's or branded undergrad, scholarship value should be judged against how much living cost remains untouched.`,
      `For ${trackLabel.toLowerCase()} applicants, the smartest UK play is often a respected university where a partial award actually changes the value story.`,
    ],
    australia: [
      `Treat ${routeNames || "merit scholarship routes"} as tuition relief rather than a full affordability solution.`,
      `Recheck the ${city} budget after the likely award level, not after the maximum headline award.`,
      `For ${trackLabel.toLowerCase()} students, a realistic award plus a workable city often beats a louder university with a weaker final budget outcome.`,
    ],
    usa: [
      `Read ${routeNames || "official scholarship pages"} carefully for level-specific reality, because undergraduate, master's, and professional routes behave very differently.`,
      `Do not assume scholarships cover housing, insurance, and setup costs unless the official wording clearly says so.`,
      `For ${trackLabel.toLowerCase()} applicants, ask whether the scholarship changes the final value enough to justify US tuition and city pressure together.`,
    ],
    "south-korea": [
      `Use ${routeNames || "university merit routes"} as a serious filter, because continuation rules can be as important as the starting award.`,
      `Check whether the award is tuition-only or whether it helps enough with living costs to change the final affordability picture.`,
      `For ${trackLabel.toLowerCase()} students, scholarship value matters most when it lowers first-year pressure without creating unrealistic GPA stress.`,
    ],
    sweden: [
      `Prioritize ${routeNames || "tuition-waiver routes"} because small awards usually do not move the final Sweden budget enough.`,
      `Treat tuition waiver chances and the city living plan as one combined decision, not two separate optimism buckets.`,
      `For ${trackLabel.toLowerCase()} applicants, Sweden only looks smart when the scholarship route is believable and the remaining living-cost story is still honest.`,
    ],
    japan: [
      `Use ${routeNames || "government and university aid routes"} early, because paperwork timing can decide the whole opportunity.`,
      `Check whether the award supports tuition only or also softens the city-cost pressure in ${city}.`,
      `For ${trackLabel.toLowerCase()} students, Japan becomes much more interesting when scholarship timing, language fit, and housing planning all line up together.`,
    ],
    china: [
      `Treat ${routeNames || "government and university scholarship routes"} as a core part of the decision, because they can change the economics materially here.`,
      `Check whether the award includes tuition waiver, stipend, accommodation help, or only a partial reduction.`,
      `For ${trackLabel.toLowerCase()} students, the smartest move is to judge scholarship strength alongside language reality and city fit instead of reading the award in isolation.`,
    ],
  };

  return {
    scholarshipRealityHeadline: `${countryHeadlineByDestination[destination.slug]} ${bandLine}`,
    scholarshipPlaybook: playbookByDestination[destination.slug],
    scholarshipSourceCards: scholarshipRoutes.map((route) => ({
      label: `${route.name} official route`,
      url: route.officialUrl,
      type: "Official" as const,
      note: `${route.coverage}. Best read before you commit emotionally to ${universityName}, especially if scholarship support is part of the affordability logic.`,
      lastVerifiedAt: route.lastVerifiedAt,
    })),
  };
}

function getCommunityHighlights(
  universityName: string,
  city: string,
  band: UniversityProfile["band"],
  cityWorkMarket: string,
  housingReality: string,
  cityHook: string,
) {
  const praiseLine =
    band === "Prestige pick"
      ? `Students usually praise ${universityName} for signal value first, then argue about whether the city cost was worth the brand.`
      : band === "Balanced option"
        ? `Students usually describe ${universityName} as believable when the city, subject fit, and total pressure feel balanced together.`
        : `Students usually keep ${universityName} on the list when it feels like a practical win, not because it has the loudest name.`;

  return [
    praiseLine,
    `The first complaint usually comes back to housing or daily-money pressure in ${city}. ${housingReality}`,
    `The most useful public threads are the ones that pressure-test part-time reality and social adjustment, not just admission excitement. ${cityWorkMarket}`,
    `The question worth asking in Reddit or Facebook groups is simple: after the first two months, did ${cityHook.toLowerCase()} still feel true?`,
  ];
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getBandRatio(
  band: UniversityProfile["band"],
) {
  if (band === "Prestige pick") {
    return 0.82;
  }

  if (band === "Balanced option") {
    return 0.62;
  }

  return 0.45;
}

function buildUniversityProfile(
  destination: DestinationProfile,
  trackValue: StudyTrackSlug,
  index: number,
): UniversityProfile {
  const track = normalizeTrack(trackValue);
  const university = destination.universities[index];
  const fieldNote = universityFieldNotes[university.name];
  const trackInsight = getCountryTrackInsight(destination, track, "career");
  const familySummary = getFamilySummary(destination, track);
  const outcomeSnapshot = getDestinationOutcomeSnapshot(destination);
  const decisionCard = buildUniversityDecisionCards(destination, track)[index];
  const annualLow = destination.annualCostBDT.annualLow;
  const annualHigh = destination.annualCostBDT.annualHigh;
  const monthlyLow = destination.annualCostBDT.monthlyLow;
  const monthlyHigh = destination.annualCostBDT.monthlyHigh;
  const annualSpread = Math.max(annualHigh - annualLow, 300000);
  const monthlySpread = Math.max(monthlyHigh - monthlyLow, 20000);
  const ratio = getBandRatio(decisionCard.band);
  const rankingSnapshot = getResolvedUniversityRankingSnapshot(university.name);
  const citySnapshot = getResolvedCityRealitySnapshot(
    university.city,
    destination.name,
  );
  const communitySourceCards = getCommunitySourceCards(
    university.name,
    university.city,
  );
  const scholarshipStrategy = getScholarshipStrategy(
    destination,
    university.name,
    decisionCard.band,
    trackInsight.track.shortLabel,
    university.city,
  );
  const firstYearEstimate = Math.round(annualLow + annualSpread * ratio);
  const monthlyEstimate = Math.round(monthlyLow + monthlySpread * ratio);
  const verdict =
    decisionCard.band === "Prestige pick"
      ? `${university.name} is worth opening first if the student wants stronger brand value and can still keep the money story disciplined.`
      : decisionCard.band === "Balanced option"
        ? `${university.name} looks strongest when the student wants a more even trade-off between reputation, cost pressure, and day-to-day livability.`
        : `${university.name} is the kind of option that becomes attractive when the family wants the subject path to stay realistic without giving up too much quality.`;

  const rankingLens =
    rankingSnapshot?.rankingContext ??
    (decisionCard.band === "Prestige pick"
      ? "Treat this as a reputation-led option. The brand signal is part of the value, so the budget and return need to be judged more carefully."
      : decisionCard.band === "Balanced option"
        ? "Treat this as a middle path. It usually makes sense when the student wants a respected option without paying only for status."
        : "Treat this as a value-led option. It can be the smarter choice when the subject fit is strong and the family wants the money story to stay believable.");

  const programStrength =
    decisionCard.band === "Prestige pick"
      ? `Very strong for ${trackInsight.track.shortLabel.toLowerCase()} if the student wants higher signalling power.`
      : decisionCard.band === "Balanced option"
        ? `Good subject strength for ${trackInsight.track.shortLabel.toLowerCase()} with a more even cost-to-value profile.`
        : `A more value-conscious path for ${trackInsight.track.shortLabel.toLowerCase()} that can still be worth serious attention.`;

  const bestFor =
    decisionCard.band === "Prestige pick"
      ? `Students who want ${trackInsight.track.shortLabel.toLowerCase()} with stronger signalling, and who can justify the higher first-year pressure.`
      : decisionCard.band === "Balanced option"
        ? `Students who want a serious ${trackInsight.track.shortLabel.toLowerCase()} option without letting prestige swallow the full budget conversation.`
        : `Students who care about subject fit and affordability more than headline-chasing.`;

  const avoidIf =
    decisionCard.band === "Prestige pick"
      ? "Avoid this if the family is already hoping that part-time work will rescue a weak budget."
      : decisionCard.band === "Balanced option"
        ? "Avoid this if you still have not pressure-tested city cost, scholarship reality, and work limits together."
        : "Avoid this if you only want a famous logo and are likely to dismiss a good value path too quickly.";

  const scholarshipCompetitiveness =
    decisionCard.band === "Prestige pick"
      ? "Scholarship help matters, but this type of university still needs a family budget that can survive without miracle funding."
      : decisionCard.band === "Balanced option"
        ? "Funding can meaningfully improve the path here, especially when the student is trying to keep total yearly pressure stable."
        : "This kind of university becomes especially interesting when even modest scholarship support keeps the full plan under control.";

  const decisionChecklist = [
    "Check whether the city cost still makes sense after tuition and setup expenses are counted together.",
    "Review whether the subject strength here is worth more to you than a louder brand elsewhere.",
    "Confirm that the legal work and post-study outcome story still feels realistic for your family.",
  ];
  const communityHighlights = getCommunityHighlights(
    university.name,
    university.city,
    decisionCard.band,
    citySnapshot?.partTimeMarket ??
      "The city-level part-time market should be treated as support, not as the main plan for survival.",
    fieldNote?.housingReality ??
      `City-level housing pressure can quietly change whether ${university.city} still feels realistic for the family budget.`,
    citySnapshot?.cityHook ??
      `${university.city} is worth reading as a lived environment, not only as a pin on the map.`,
  );
  const sourceCards = [
    ...destination.sourceCards,
    ...getOfficialSourceCardsForDestination(destination.slug).slice(0, 3),
    ...(getUniversityCommunityInsight(university.name)?.sourceCards ?? []),
    ...(getUniversityOfficialInsight(university.name)?.sourceCards ?? []),
    ...(getUniversityScholarshipInsight(university.name)?.sourceCards ?? []),
    ...(getUniversityTrackOfficialInsight(university.name, track)?.sourceCards ?? []),
    ...scholarshipStrategy.scholarshipSourceCards,
    ...communitySourceCards,
  ].filter(
    (card, cardIndex, cards) =>
      cards.findIndex((candidate) => candidate.url === card.url) === cardIndex,
  );

  return {
    slug: `${destination.slug}-${slugify(university.name)}`,
    name: university.name,
    city: university.city,
    destinationSlug: destination.slug,
    destinationName: destination.name,
    region: destination.region,
    track,
    band: decisionCard.band,
    institutionType:
      fieldNote?.institutionType ?? (privateUniversityNames.has(university.name) ? "Private" : "Public"),
    strongestSubjects: decisionCard.strongestSubjects,
    internationalStudentSignal: decisionCard.internationalStudentSignal,
    rankingLens,
    rankingLabel:
      fieldNote?.rankingLabel ??
      `Treat this as a ${decisionCard.band.toLowerCase()} for ${trackInsight.track.shortLabel.toLowerCase()} that should be judged with budget and outcome together.`,
    rankingSnapshotLabel:
      rankingSnapshot?.qsGlobal
        ? `QS ${rankingSnapshot.qsGlobal}`
        : rankingSnapshot?.theGlobal
          ? `THE ${rankingSnapshot.theGlobal}`
          : "Ranking snapshot is still being verified",
    rankingFallbackLabel:
      rankingSnapshot?.qsGlobal && rankingSnapshot?.theGlobal
        ? `THE ${rankingSnapshot.theGlobal}`
        : undefined,
    rankingSourceLine: rankingSnapshot?.qsGlobal
      ? rankingSnapshot?.theGlobal
        ? "QS is shown first. THE is kept beside it as the fallback global check."
        : "QS is shown first because the current strongest global snapshot is locked there."
      : rankingSnapshot?.theGlobal
        ? "THE is shown here because a stable QS number is not yet locked in the current research layer."
        : "This page is leaning more on subject and benchmark reputation than on one stable global ranking number.",
    rankingBenchmarkHeadline:
      rankingSnapshot?.benchmarkBadges[0] ?? programStrength,
    rankingBadges:
      rankingSnapshot?.benchmarkBadges ??
      [
        decisionCard.band === "Prestige pick"
          ? "Reputation-led"
          : decisionCard.band === "Balanced option"
            ? "Balanced value"
            : "Budget-smart",
        `${trackInsight.track.shortLabel} fit`,
      ],
    programStrength,
    verdict,
    bestFor,
    avoidIf,
    totalCostLabel: `Plan roughly around BDT ${firstYearEstimate.toLocaleString()} for the first year before counting on part-time income.`,
    livingCostLabel: `A realistic city-level monthly planning range is around BDT ${monthlyEstimate.toLocaleString()}, but the safer way to think about it is still ${destination.livingBand.toLowerCase()}.`,
    scholarshipCompetitiveness,
    workLens: decisionCard.partTimeReality,
    legalWorkSnapshot: outcomeSnapshot.workRules,
    hourlyPaySnapshot: outcomeSnapshot.payRange,
    scholarshipLens: `${trackInsight.scholarshipLens} ${destination.scholarshipsNote}`,
    scholarshipRealityHeadline: scholarshipStrategy.scholarshipRealityHeadline,
    scholarshipPlaybook: scholarshipStrategy.scholarshipPlaybook,
    scholarshipSourceCards: scholarshipStrategy.scholarshipSourceCards,
    familyLens: familySummary.headline,
    outcomeLens: familySummary.outcomeLabel,
    prPathLabel: outcomeSnapshot.prLens,
    citizenshipPathLabel: outcomeSnapshot.citizenshipLens,
    mobilityLabel: outcomeSnapshot.mobilityLens,
    languageReality:
      fieldNote?.languageReality ??
      `Language fit still matters once ${university.name} turns from an offer into daily life and work reality.`,
    applicationReality:
      fieldNote?.applicationReality ??
      `Treat this as a serious shortlist item only if the academic fit and budget story both survive review for ${trackInsight.track.shortLabel.toLowerCase()}.`,
    housingReality:
      fieldNote?.housingReality ??
      `City-level housing pressure can quietly change whether ${university.city} still feels realistic for the family budget.`,
    afterGradAngle:
      fieldNote?.afterGradAngle ??
      `The best result usually comes when the student connects ${trackInsight.track.shortLabel.toLowerCase()} study with practical exposure before graduation.`,
    locationLine:
      citySnapshot?.locationLine ?? `${university.city}, ${destination.name}`,
    weatherSummary:
      citySnapshot?.weather ??
      `Weather and daily rhythm in ${university.city} can change the student experience more than many first-time applicants expect.`,
    cityKnownFor:
      citySnapshot?.knownFor ??
      `${university.city} should be judged for what it is actually known for in the destination economy, not just for the university name sitting inside it.`,
    cityWorkMarket:
      citySnapshot?.partTimeMarket ??
      `The city-level part-time market should be treated as support, not as the main plan for survival.`,
    cityHook:
      citySnapshot?.cityHook ??
      `${university.city} is worth reading as a lived environment, not only as a pin on the map.`,
    communityPulse:
      citySnapshot?.communityPulse ??
      `Public student conversations usually come back to the same question here: does the city-and-cost reality still feel honest after the university excitement fades?`,
    communityHighlights,
    communitySourceCards,
    caution: decisionCard.caution,
    decisionChecklist,
    note: university.note,
    sourceCards,
    evidence: destination.evidence.slice(0, 2),
  };
}

export function getUniversityProfiles(trackValue?: string) {
  const track = normalizeTrack(trackValue);

  return destinationProfiles.flatMap((destination) =>
    destination.universities.map((_, index) =>
      buildUniversityProfile(destination, track, index),
    ),
  );
}

export function getUniversityBySlug(slug: string, trackValue?: string) {
  const track = normalizeTrack(trackValue);

  for (const destination of destinationProfiles) {
    for (let index = 0; index < destination.universities.length; index += 1) {
      const profile = buildUniversityProfile(destination, track, index);

      if (profile.slug === slug) {
        return profile;
      }
    }
  }

  return undefined;
}

export function getUniversitiesBySlugs(
  slugs: string[],
  trackValue?: string,
) {
  const wanted = new Set(slugs);

  return getUniversityProfiles(trackValue).filter((university) =>
    wanted.has(university.slug),
  );
}

export function getUniversitiesForDestination(
  destinationSlug: DestinationProfile["slug"],
  trackValue?: string,
) {
  const destination = getDestinationBySlug(destinationSlug);

  if (!destination) {
    return [];
  }

  const track = normalizeTrack(trackValue);

  return destination.universities.map((_, index) =>
    buildUniversityProfile(destination, track, index),
  );
}
