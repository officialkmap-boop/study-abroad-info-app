import type { SourceRecord } from "@/lib/site-data";

export type UniversityRankingSnapshot = {
  qsGlobal?: string;
  theGlobal?: string;
  benchmarkBadges: string[];
  rankingContext: string;
};

export type CityRealitySnapshot = {
  locationLine: string;
  weather: string;
  knownFor: string;
  partTimeMarket: string;
  cityHook: string;
  communityPulse: string;
};

const snapshotDate = "April 18, 2026";

const rankingAliases: Record<string, string> = {
  "LinkÃ¶ping University": "Linkoping University",
  "Linköping University": "Linkoping University",
  "Freie UniversitÃ¤t Berlin": "Freie Universitat Berlin",
  "Freie Universität Berlin": "Freie Universitat Berlin",
  "University of BorÃ¥s": "University of Boras",
  "University of Borås": "University of Boras",
  "Humboldt University of Berlin": "Humboldt-Universitat zu Berlin",
  "TU Darmstadt": "Technical University of Darmstadt",
  "University College London": "UCL",
  "UNSW Sydney": "The University of New South Wales (UNSW Sydney)",
  "University of Melbourne": "The University of Melbourne",
  "University of Sydney": "The University of Sydney",
  "Australian National University": "Australian National University (ANU)",
  "University of California, Berkeley": "University of California, Berkeley (UCB)",
  "University of California, Los Angeles": "University of California, Los Angeles (UCLA)",
  "University of Michigan": "University of Michigan-Ann Arbor",
};

const cityAliases: Record<string, string> = {
  "LinkÃ¶ping": "Linkoping",
  "Linköping": "Linkoping",
  "BorÃ¥s": "Boras",
  "Borås": "Boras",
  "St. John’s": "St. John's",
};

const rankingSnapshots: Record<string, UniversityRankingSnapshot> = {
  "Technical University of Munich": {
    qsGlobal: "#22 globally",
    theGlobal: "Top 35 globally",
    benchmarkBadges: ["QS top 25", "Engineering flagship", "Research-heavy"],
    rankingContext:
      "The ranking signal here is part of the decision, especially for engineering and technical tracks where TUM's global name can genuinely change employer and family perception.",
  },
  "University of Freiburg": {
    qsGlobal: "#201 globally",
    benchmarkBadges: ["Historic Germany", "Research public", "Balanced value"],
    rankingContext:
      "Freiburg is more of a calm, research-led Germany option than a prestige headline. It starts looking attractive when the student wants a serious university in a more livable city setting.",
  },
  "Freie Universitat Berlin": {
    qsGlobal: "#=88 globally",
    benchmarkBadges: ["QS top 100", "Berlin alliance", "Humanities-visible"],
    rankingContext:
      "Freie University is one of the stronger broad-profile Berlin names. It becomes especially persuasive for students who want a respected German public university inside a major capital-city ecosystem.",
  },
  "Humboldt-Universitat zu Berlin": {
    qsGlobal: "#130 globally",
    benchmarkBadges: ["Berlin prestige", "Research public", "Social-science visible"],
    rankingContext:
      "Humboldt is a serious Berlin academic brand with a stronger reputation than many students expect from the raw number alone, especially in social sciences and humanities-facing paths.",
  },
  "RWTH Aachen University": {
    qsGlobal: "#99 globally",
    theGlobal: "Top 100 in many engineering-led comparisons",
    benchmarkBadges: ["QS top 100", "Engineering-heavy", "Applied public"],
    rankingContext:
      "RWTH is the kind of university where the engineering brand matters more than broad lifestyle marketing, which is why it often overperforms against flashier names.",
  },
  "University of Mannheim": {
    theGlobal: "Respected business-facing public",
    benchmarkBadges: ["Business-visible", "Value public", "Employer-friendly"],
    rankingContext:
      "Mannheim is better read through business and management strength than through raw global-rank obsession, especially for undergraduate business applicants.",
  },
  "University of Alberta": {
    qsGlobal: "#94 globally",
    theGlobal: "Top 125 globally",
    benchmarkBadges: ["QS top 100", "Research public", "Balanced Canada pick"],
    rankingContext:
      "Alberta carries enough rank weight to matter, but it is most convincing when paired with its calmer city-cost story rather than treated as prestige for prestige's sake.",
  },
  "McMaster University": {
    qsGlobal: "#=173 globally",
    benchmarkBadges: ["Health-visible", "Research public", "Ontario balanced"],
    rankingContext:
      "McMaster is more persuasive when students care about health, science, and a respected public-university ecosystem than when they are chasing only the biggest global number.",
  },
  "York University": {
    qsGlobal: "#362 globally",
    theGlobal: "Top 400 globally",
    benchmarkBadges: ["Business-visible", "Toronto access", "Broad public"],
    rankingContext:
      "York is not a pure rankings play. The stronger argument is city access plus Schulich or program-specific strength, not the headline global number alone.",
  },
  "Queen's University": {
    qsGlobal: "#=191 globally",
    benchmarkBadges: ["Business-visible", "Historic Canada", "Smaller-city prestige"],
    rankingContext:
      "Queen's is not about raw global ranking dominance. It works when the family values a recognizable Canadian brand and a more contained university-town experience.",
  },
  "Western University": {
    qsGlobal: "#151 globally",
    benchmarkBadges: ["QS top 200", "Research-heavy", "Ontario flagship feel"],
    rankingContext:
      "Western gives students a stronger Canada signal than many families expect at first glance. It works best when the student wants a recognizable research university and a calmer Ontario city than Toronto.",
  },
  "University of Calgary": {
    qsGlobal: "#211 globally",
    benchmarkBadges: ["Public value", "Western Canada", "Balanced city-cost story"],
    rankingContext:
      "Calgary is more of a pragmatic Canadian option than a prestige flex. It becomes useful when the student wants a credible public university with a calmer city-cost trade-off than Toronto or Vancouver.",
  },
  "University of Ottawa": {
    qsGlobal: "#=219 globally",
    benchmarkBadges: ["Capital-city public", "Policy-friendly", "Bilingual environment"],
    rankingContext:
      "Ottawa works well for students who like the idea of a structured capital-city environment and a serious public university, especially when policy or public-sector visibility matters.",
  },
  "Memorial University of Newfoundland": {
    qsGlobal: "661-670 globally",
    theGlobal: "Value-driven public",
    benchmarkBadges: ["Value pick", "Lower-cost Canada", "Undergrad-friendly"],
    rankingContext:
      "Memorial makes sense when affordability and workable study conditions beat pure rank-chasing. The number matters less than the money-to-degree logic.",
  },
  "University of Birmingham": {
    qsGlobal: "#76 globally",
    theGlobal: "Top 100 globally",
    benchmarkBadges: ["QS top 100", "Triple-crown business", "Strong UK brand"],
    rankingContext:
      "Birmingham's rank gives it real trust value for families, especially when they want the UK but need something more grounded than London-only thinking.",
  },
  "University of Sheffield": {
    qsGlobal: "#92 globally",
    theGlobal: "Top 125 globally",
    benchmarkBadges: ["QS top 100", "Engineering-friendly", "Student-city value"],
    rankingContext:
      "Sheffield's ranking is high enough to be credible and low enough on cost pressure to feel smarter than chasing only louder UK brands.",
  },
  "University of Stuttgart": {
    qsGlobal: "#=310 globally",
    benchmarkBadges: ["Engineering-facing", "German public", "Automotive ecosystem"],
    rankingContext:
      "Stuttgart is stronger as an engineering-and-industry option than as a broad prestige name. It makes the most sense when the student values employer ecosystem and technical fit over brand theatre.",
  },
  "University of Glasgow": {
    qsGlobal: "#79 globally",
    theGlobal: "Top 100 globally",
    benchmarkBadges: ["QS top 100", "Russell Group", "Public-health friendly"],
    rankingContext:
      "Glasgow works when the student wants a recognizable UK brand and a city that still leaves some room for a believable cost story.",
  },
  "University of Manchester": {
    qsGlobal: "#35 globally",
    benchmarkBadges: ["QS top 35", "Russell Group", "Big-city flagship"],
    rankingContext:
      "Manchester is one of the strongest all-round UK signals in the app. The rank is a real draw, but it should be weighed against one-year UK cost intensity and city living pressure.",
  },
  "University of Warwick": {
    qsGlobal: "#74 globally",
    benchmarkBadges: ["QS top 75", "Business-visible", "Employer-friendly"],
    rankingContext:
      "Warwick is one of the UK universities that families often trust quickly, especially for business and economics-oriented paths, because the brand feels strong even outside pure rankings talk.",
  },
  "University of Bristol": {
    qsGlobal: "#51 globally",
    benchmarkBadges: ["QS top 60", "Russell Group", "Research-heavy"],
    rankingContext:
      "Bristol is a strong UK reputation play that sits just below the loudest global brands. It often feels attractive because the academic signal is high even when the city is not the first name families mention.",
  },
  "University of Nottingham": {
    qsGlobal: "#97 globally",
    benchmarkBadges: ["QS top 100", "Russell Group", "Balanced UK city"],
    rankingContext:
      "Nottingham works well when the student wants a globally respectable UK university without automatically paying London or Oxbridge-style pressure.",
  },
  "University of Leeds": {
    qsGlobal: "#86 globally",
    benchmarkBadges: ["QS top 100", "Student-city brand", "Broad flagship"],
    rankingContext:
      "Leeds is one of those universities where the global rank and student-city reputation reinforce each other. It becomes persuasive when families want a solid UK name with a more grounded city story.",
  },
  "University of Southampton": {
    qsGlobal: "#87 globally",
    benchmarkBadges: ["QS top 100", "Engineering-friendly", "Coastal UK option"],
    rankingContext:
      "Southampton is especially useful for students who want a respected UK university with real engineering and technical weight, without defaulting to the most expensive city routes.",
  },
  "Durham University": {
    qsGlobal: "#=94 globally",
    benchmarkBadges: ["QS top 100", "Collegiate prestige", "Historic UK brand"],
    rankingContext:
      "Durham is one of the UK universities where brand and atmosphere do a lot of work. It suits students who want a recognized UK name and a more contained university-town setting.",
  },
  "Monash University": {
    qsGlobal: "#37 globally",
    theGlobal: "Top 50 globally",
    benchmarkBadges: ["QS top 50", "Australia flagship", "Health strong"],
    rankingContext:
      "Monash has a real ranking signal. The question is not whether the name is strong enough, but whether the family is comfortable paying for that level of brand and city pressure.",
  },
  "University of Queensland": {
    qsGlobal: "#=42 globally",
    benchmarkBadges: ["QS top 50", "Australia flagship", "Research-heavy"],
    rankingContext:
      "Queensland works as a true flagship option, especially for students who want a globally legible Australian degree but prefer Brisbane over the heaviest Sydney-Melbourne cost story.",
  },
  "University of Technology Sydney": {
    qsGlobal: "#96 globally",
    benchmarkBadges: ["QS top 100", "Applied city tech", "Sydney employability"],
    rankingContext:
      "UTS works when the student wants a strong applied-tech and employability story in Sydney without paying only for sandstone-university prestige.",
  },
  "University of Adelaide": {
    qsGlobal: "#82 globally",
    theGlobal: "Top 130 globally",
    benchmarkBadges: ["QS top 100", "Value Australia", "Public-health friendly"],
    rankingContext:
      "Adelaide gives students a proper top-100-style public brand without forcing them into the heaviest Australian city-cost conversation.",
  },
  "University of Western Australia": {
    qsGlobal: "#77 globally",
    benchmarkBadges: ["QS top 100", "Perth flagship", "Research public"],
    rankingContext:
      "UWA gives students a serious Australian flagship signal in a city that often feels calmer than the east-coast options. That balance is a big part of its value.",
  },
  "Queensland University of Technology": {
    qsGlobal: "#213 globally",
    theGlobal: "Top 250 globally",
    benchmarkBadges: ["Applied tech", "Industry-facing", "Brisbane value"],
    rankingContext:
      "QUT is stronger as an employability and practical-learning pick than as a pure prestige label, which is often exactly why it makes financial sense.",
  },
  "Technical University of Berlin": {
    qsGlobal: "#147 globally",
    theGlobal: "Top 150 engineering-facing public",
    benchmarkBadges: ["Berlin tech", "Engineering breadth", "Public value"],
    rankingContext:
      "TU Berlin matters because it pairs a respectable technical rank with Berlin access, not because it tries to imitate Munich's brand story.",
  },
  "Karlsruhe Institute of Technology": {
    qsGlobal: "#=98 globally",
    benchmarkBadges: ["QS top 100", "Engineering-heavy", "German tech flagship"],
    rankingContext:
      "KIT is one of the strongest engineering-facing public options in Germany. It appeals most when the student wants technical credibility without paying only for Munich or Berlin image value.",
  },
  "Technical University of Darmstadt": {
    qsGlobal: "#=253 globally",
    benchmarkBadges: ["Engineering-facing", "German technical public", "Subject strength visible"],
    rankingContext:
      "TU Darmstadt is more compelling as a technical-specialist public university than as a broad prestige brand. It makes sense when engineering fit and practical seriousness matter more than a loud global label.",
  },
  "Ludwig Maximilian University of Munich": {
    qsGlobal: "#=58 globally",
    benchmarkBadges: ["QS top 60", "Germany elite", "Broad flagship"],
    rankingContext:
      "LMU is one of Germany's clearest broad-prestige names. It matters most for students who want a recognized flagship brand beyond a purely technical identity.",
  },
  "University of Bonn": {
    qsGlobal: "#=207 globally",
    benchmarkBadges: ["Research-facing", "Germany public", "Balanced prestige"],
    rankingContext:
      "Bonn is a good example of a German public university that carries real research credibility without needing to sell itself as a lifestyle or image-heavy choice.",
  },
  "University of Cologne": {
    qsGlobal: "#=272 globally",
    benchmarkBadges: ["Germany public", "Large-city option", "Broad ecosystem"],
    rankingContext:
      "Cologne is more of a broad city-university option than a prestige headline. It becomes useful when the student wants a large German city and a credible public-university base together.",
  },
  "Heidelberg University": {
    qsGlobal: "#80 globally",
    benchmarkBadges: ["QS top 100", "Historic Germany elite", "Research flagship"],
    rankingContext:
      "Heidelberg is one of Germany's clearest broad academic prestige signals. It matters most for students who want a globally recognizable historic research university, not just a technical-specialist path.",
  },
  "Deakin University": {
    qsGlobal: "#197 globally",
    theGlobal: "Top 250 globally",
    benchmarkBadges: ["UG-friendly CS", "Applied Australia", "Employability-led"],
    rankingContext:
      "Deakin is a practical rank-and-outcome play. It becomes attractive when the student wants solid Australian legitimacy without paying only for name aura.",
  },
  "RMIT University": {
    qsGlobal: "#125 globally",
    benchmarkBadges: ["QS top 125", "Applied tech", "Melbourne industry-facing"],
    rankingContext:
      "RMIT is strongest when the student values applied learning, city-industry links, and a more practical reputation than pure prestige theatre.",
  },
  "Arizona State University": {
    qsGlobal: "#200 globally",
    theGlobal: "Top 200-250 public",
    benchmarkBadges: ["Large public", "Innovation-heavy", "STEM-friendly"],
    rankingContext:
      "ASU's rank helps, but the bigger strength is the size of the ecosystem and the way that ecosystem can be turned into projects, internships, and employer exposure.",
  },
  "University of Illinois Chicago": {
    qsGlobal: "#365 globally",
    theGlobal: "Top 300-400 globally",
    benchmarkBadges: ["Urban public", "Public-health friendly", "Chicago access"],
    rankingContext:
      "UIC is more compelling as a city-opportunity and health-facing university than as a top-rank vanity pick, which is how students should read it.",
  },
  "University of Texas at Arlington": {
    theGlobal: "Ranked public, value-first US option",
    benchmarkBadges: ["Value US", "STEM-leaning", "Practical public"],
    rankingContext:
      "UTA works best when the student wants the U.S. but needs a more grounded cost-to-outcome path rather than a globally elite label.",
  },
  "Northeastern University": {
    qsGlobal: "#384 globally",
    benchmarkBadges: ["Co-op visible", "Boston private", "Career-led"],
    rankingContext:
      "Northeastern is a better employability-and-location story than a pure rank story. It becomes attractive when the student values co-op logic and Boston access enough to justify the price.",
  },
  "University of Wisconsin-Madison": {
    qsGlobal: "#=110 globally",
    benchmarkBadges: ["QS top 110", "Public flagship", "Research-heavy"],
    rankingContext:
      "Wisconsin-Madison is a classic strong US public. It makes sense when the student wants a respected research university without paying only for private-brand status.",
  },
  "University of North Carolina at Chapel Hill": {
    qsGlobal: "#=140 globally",
    benchmarkBadges: ["Public flagship", "Health-visible", "College-town strength"],
    rankingContext:
      "UNC works best when the student values a serious public-university signal, especially in health and research-adjacent paths, more than a giant-city lifestyle story.",
  },
  "University of Florida": {
    qsGlobal: "#=212 globally",
    benchmarkBadges: ["Public value", "Warm-climate option", "Broad STEM public"],
    rankingContext:
      "Florida is more of a value-and-scale public-university option than a global-rank flex. It becomes useful when the student wants a credible US route that still feels somewhat cost-aware.",
  },
  "Seoul National University": {
    qsGlobal: "#35 globally",
    theGlobal: "Top 100 globally",
    benchmarkBadges: ["QS top 50", "Korea flagship", "Research-intensive"],
    rankingContext:
      "SNU is a true flagship. The ranking signal is real, but so are the pressure, competition, and adaptation expectations around it.",
  },
  "Korea University": {
    qsGlobal: "#61 globally",
    theGlobal: "Top 150 globally",
    benchmarkBadges: ["QS top 100", "Business-visible", "Seoul prestige"],
    rankingContext:
      "Korea University is one of the Korean names families immediately understand, which gives it real signalling value in business and professional tracks.",
  },
  "Yonsei University": {
    qsGlobal: "#50 globally",
    benchmarkBadges: ["QS top 50", "Seoul elite", "Private flagship"],
    rankingContext:
      "Yonsei is one of the clearest prestige signals in South Korea after SNU. It matters because the name carries weight in both family perception and competitive professional tracks.",
  },
  "Sungkyunkwan University": {
    qsGlobal: "#=126 globally",
    benchmarkBadges: ["QS top 130", "Seoul private powerhouse", "Industry-linked"],
    rankingContext:
      "Sungkyunkwan works best when the student wants a strong Korean academic signal with visible industry relevance, especially in business and tech-adjacent tracks.",
  },
  "Hanyang University": {
    qsGlobal: "#159 globally",
    benchmarkBadges: ["Engineering-visible", "Seoul private", "Career-oriented"],
    rankingContext:
      "Hanyang is a good example of a university that can outperform its quieter global profile for the right student, especially when engineering and employability matter more than a luxury brand aura.",
  },
  "Ewha Womans University": {
    qsGlobal: "#=504 globally",
    benchmarkBadges: ["Seoul private", "Undergrad-friendly", "Women-centered flagship"],
    rankingContext:
      "Ewha is not a global-rank-first choice. It matters more as a distinctive Seoul university with a strong identity, broad program range, and a setting many students find easier to navigate than a more anonymous mega-campus.",
  },
  "Kyungpook National University": {
    qsGlobal: "#=519 globally",
    benchmarkBadges: ["Regional Korea flagship", "Public value", "Broad ecosystem"],
    rankingContext:
      "Kyungpook is not a Seoul-prestige play. It becomes useful when the student wants South Korea to feel more affordable and regionally grounded without dropping into an unknown option.",
  },
  "Sogang University": {
    qsGlobal: "#=558 globally",
    benchmarkBadges: ["Seoul private", "Business-visible", "Smaller-campus feel"],
    rankingContext:
      "Sogang matters more for students who want a known Seoul private-university environment than for those chasing the strongest global number. It is a fit story before it is a rank story.",
  },
  "Chung-Ang University": {
    qsGlobal: "#479 globally",
    benchmarkBadges: ["Seoul private", "Broad major mix", "City-campus appeal"],
    rankingContext:
      "Chung-Ang works when the student wants Seoul access and a broad university setup, but should still be judged as a practical city option rather than a prestige-heavy choice.",
  },
  "University of Seoul": {
    theGlobal: "City public with growing international visibility",
    benchmarkBadges: ["Seoul city access", "Public value", "Tech-capable"],
    rankingContext:
      "The University of Seoul is less about headline rank and more about the trade-off: public-city access, practical majors, and a more believable Seoul value story.",
  },
  KAIST: {
    qsGlobal: "#53 globally",
    benchmarkBadges: ["QS top 60", "Korea tech flagship", "Innovation-led"],
    rankingContext:
      "KAIST is one of the strongest technical signals in South Korea. It matters most for students who want science and engineering credibility rather than a generic prestige label.",
  },
  POSTECH: {
    qsGlobal: "#102 globally",
    benchmarkBadges: ["QS top 110", "Korea tech specialist", "Research-intensive"],
    rankingContext:
      "POSTECH is not the broadest name on the shortlist, but for engineering and science-minded students it can be more relevant than louder general-brand universities.",
  },
  "Lund University": {
    qsGlobal: "#75 globally",
    theGlobal: "Top 100 globally",
    benchmarkBadges: ["QS top 100", "International Sweden", "Sustainability-friendly"],
    rankingContext:
      "Lund carries enough ranking power to feel prestigious, but it often wins because it gives that status in a more manageable city than Stockholm.",
  },
  "KTH Royal Institute of Technology": {
    qsGlobal: "#74 globally",
    theGlobal: "Top 100 globally",
    benchmarkBadges: ["QS top 100", "Tech flagship", "Stockholm innovation"],
    rankingContext:
      "KTH is one of the clearest European tech-brand options in the current set, especially for students who want a strong engineering or CS signal in Sweden.",
  },
  "Linköping University": {
    qsGlobal: "#304 globally",
    theGlobal: "Top 300-400 globally",
    benchmarkBadges: ["CS value", "Industry-linked", "Calmer Sweden pick"],
    rankingContext:
      "Linköping's number is respectable, but the real appeal is its technical seriousness plus a less inflated cost and status story than Stockholm-centered choices.",
  },
  "University of Tokyo": {
    qsGlobal: "#32 globally",
    theGlobal: "Top 50 globally",
    benchmarkBadges: ["QS top 50", "Japan flagship", "Research-heavy"],
    rankingContext:
      "The University of Tokyo is one of the few names in Asia where the global ranking alone changes how families and employers read the degree.",
  },
  "Waseda University": {
    qsGlobal: "#196 globally",
    benchmarkBadges: ["QS top 200", "Tokyo private flagship", "Employer-visible"],
    rankingContext:
      "Waseda is not a raw top-50 global rank play. Its value is the combination of Tokyo visibility, private-network reputation, and a broad appeal that many families recognize quickly.",
  },
  "Kyoto University": {
    qsGlobal: "#57 globally",
    theGlobal: "Top 100 globally",
    benchmarkBadges: ["QS top 100", "Research-first", "Japan elite"],
    rankingContext:
      "Kyoto gives students a very high-end Japanese academic signal, especially for engineering and science tracks where research weight matters.",
  },
  "Osaka University": {
    qsGlobal: "#86 globally",
    theGlobal: "Top 175 globally",
    benchmarkBadges: ["QS top 100", "Balanced Japan elite", "Engineering-friendly"],
    rankingContext:
      "Osaka is strong because it offers serious Japanese academic credibility without needing to sell only a Tokyo dream.",
  },
  "Hokkaido University": {
    qsGlobal: "#173 globally",
    theGlobal: "Top 200 globally",
    benchmarkBadges: ["Engineering breadth", "English-access route", "Research public"],
    rankingContext:
      "Hokkaido gives students a serious engineering ecosystem and a more breathable city story, which is why it can beat more famous names for the right applicant.",
  },
  "Tsinghua University": {
    qsGlobal: "#17 globally",
    theGlobal: "Top 20 globally",
    benchmarkBadges: ["QS top 20", "Engineering powerhouse", "Asia flagship"],
    rankingContext:
      "Tsinghua is one of the clearest elite technical signals in the whole dataset. If the student can access it, the rank genuinely matters.",
  },
  "Shanghai Jiao Tong University": {
    qsGlobal: "#45 globally",
    theGlobal: "Top 100 globally",
    benchmarkBadges: ["QS top 50", "Engineering strong", "Shanghai flagship"],
    rankingContext:
      "SJTU works as both a rank-led and city-led option, especially for students who want engineering strength inside a major Chinese economic hub.",
  },
  "University of Toronto": {
    qsGlobal: "#29 globally",
    benchmarkBadges: ["QS top 30", "Canada flagship", "Research-intensive"],
    rankingContext:
      "Toronto is a real reputation play. The ranking helps immediately, but the smarter question for a Bangladeshi family is whether that reputation is still worth the total city-cost pressure.",
  },
  "University of British Columbia": {
    qsGlobal: "#40 globally",
    benchmarkBadges: ["QS top 50", "Canada flagship", "Global-city brand"],
    rankingContext:
      "UBC carries global weight, but that weight sits inside Vancouver's expensive reality. It makes most sense when the student wants both rank and a visibly international city ecosystem.",
  },
  "McGill University": {
    qsGlobal: "#27 globally",
    benchmarkBadges: ["QS top 30", "Canada elite", "Historic flagship"],
    rankingContext:
      "McGill is one of the few Canadian names where the ranking and historic brand both matter strongly. The real filter is whether the student is comfortable with Montreal's language and winter reality too.",
  },
  "University of Waterloo": {
    qsGlobal: "#=119 globally",
    benchmarkBadges: ["QS top 120", "Tech-employability", "Co-op heavyweight"],
    rankingContext:
      "Waterloo is not mainly a prestige-logo story. It becomes convincing when the student cares about computer science, engineering, and employability more than a softer brand aura.",
  },
  UCL: {
    qsGlobal: "#9 globally",
    benchmarkBadges: ["QS top 10", "London flagship", "Research heavyweight"],
    rankingContext:
      "UCL is one of the clearest UK global-brand options in the app. That ranking is real, but the London price tag is just as real, so the student has to want the full package.",
  },
  "Imperial College London": {
    qsGlobal: "#2 globally",
    benchmarkBadges: ["QS top 5", "STEM powerhouse", "London prestige"],
    rankingContext:
      "Imperial is not a maybe-prestige option. It is one of the strongest global engineering and science brands in the shortlist, which means cost pressure and competition both rise with the name.",
  },
  "The University of Melbourne": {
    qsGlobal: "#19 globally",
    benchmarkBadges: ["QS top 20", "Australia flagship", "Research-heavy"],
    rankingContext:
      "Melbourne is a pure high-brand option in Australia. It makes sense when the student wants a globally legible degree and can still keep the city-cost story honest.",
  },
  "The University of New South Wales (UNSW Sydney)": {
    qsGlobal: "#20 globally",
    benchmarkBadges: ["QS top 20", "Sydney flagship", "Engineering strong"],
    rankingContext:
      "UNSW is one of the strongest Australian names for engineering and technical credibility. The main trade-off is paying Sydney-level money for that signal.",
  },
  "The University of Sydney": {
    qsGlobal: "#=25 globally",
    benchmarkBadges: ["QS top 25", "Sydney prestige", "Broad flagship"],
    rankingContext:
      "Sydney works when the student wants a highly visible Australian brand, but the brand only makes sense if the family is not underestimating the city-cost burden.",
  },
  "Australian National University (ANU)": {
    qsGlobal: "#=32 globally",
    benchmarkBadges: ["QS top 35", "Policy prestige", "Research public"],
    rankingContext:
      "ANU matters most for students who value policy, research, and a quieter flagship environment more than a louder city-brand story.",
  },
  "University of California, Berkeley (UCB)": {
    qsGlobal: "#=17 globally",
    benchmarkBadges: ["QS top 20", "US flagship public", "STEM elite"],
    rankingContext:
      "Berkeley is one of the clearest academic-signal universities in the whole app. The harder question is whether the student wants that level of prestige inside Bay Area cost pressure.",
  },
  "University of California, Los Angeles (UCLA)": {
    qsGlobal: "#46 globally",
    benchmarkBadges: ["QS top 50", "US flagship public", "Global-city signal"],
    rankingContext:
      "UCLA gives a serious global-public-university signal, but that signal lives inside Los Angeles pricing and lifestyle intensity, which families should judge very soberly.",
  },
  "Carnegie Mellon University": {
    qsGlobal: "#52 globally",
    benchmarkBadges: ["QS top 60", "CS powerhouse", "Private elite"],
    rankingContext:
      "Carnegie Mellon matters because certain subjects, especially computer science and engineering-heavy tracks, can carry much stronger signal than the overall rank alone suggests.",
  },
  "University of Michigan-Ann Arbor": {
    qsGlobal: "#45 globally",
    benchmarkBadges: ["QS top 50", "Public flagship", "Broad elite"],
    rankingContext:
      "Michigan is one of the few US public universities where the flagship identity is obvious even to non-specialists. That makes it strong, but not automatically cheap enough to be easy.",
  },
  "Purdue University": {
    qsGlobal: "#=88 globally",
    benchmarkBadges: ["QS top 100", "Engineering-first", "Value flagship"],
    rankingContext:
      "Purdue looks especially good when the student wants engineering credibility without paying only for a coastal prestige story.",
  },
  "Peking University": {
    qsGlobal: "#14 globally",
    benchmarkBadges: ["QS top 15", "China elite", "Broad flagship"],
    rankingContext:
      "Peking University is one of the clearest elite names in Asia. If a student can reach it, the global signal is very real across both family perception and academic prestige.",
  },
  "Uppsala University": {
    qsGlobal: "#93 globally",
    benchmarkBadges: ["QS top 100", "Historic Sweden", "Research-facing"],
    rankingContext:
      "Uppsala gives Sweden a respected historic flagship outside Stockholm. It works best when the student wants real academic credibility with a calmer city feel.",
  },
  "Karolinska Institutet": {
    benchmarkBadges: ["No. 1 in medicine (QS subject)", "Health flagship", "Research elite"],
    rankingContext:
      "Karolinska is one of the clearest examples of why subject strength can matter more than an overall rank. For medicine and health-facing students, the subject reputation is the real story.",
  },
  "Chalmers University of Technology": {
    qsGlobal: "#165 globally",
    benchmarkBadges: ["Engineering-first", "Sweden tech brand", "Industry-linked"],
    rankingContext:
      "Chalmers is a strong engineering identity play in Sweden. It makes most sense when the student values technical seriousness and employer relevance more than headline prestige.",
  },
  "Lulea University of Technology": {
    benchmarkBadges: ["QS subject top 30", "Engineering niche", "Arctic-tech specialist"],
    rankingContext:
      "Lulea is better understood through specialist subject strength than a broad global-brand conversation. It becomes attractive when the student wants a focused engineering or industrial-tech environment and is comfortable with a harsher climate.",
  },
  "Stockholm University": {
    qsGlobal: "#=147 globally",
    benchmarkBadges: ["Capital-city public", "Research-facing", "Balanced Sweden"],
    rankingContext:
      "Stockholm University is not Sweden's loudest prestige brand, but it becomes attractive when the student wants capital-city access with a more grounded academic story than a pure tech-school route.",
  },
  "University of Gothenburg": {
    qsGlobal: "#202 globally",
    benchmarkBadges: ["Large Sweden public", "Balanced city option", "Research-facing"],
    rankingContext:
      "Gothenburg is more of a balanced public-university play than a prestige headline. It makes sense when the student wants Sweden to feel liveable and broad rather than narrowly brand-driven.",
  },
  "Umea University": {
    qsGlobal: "#=401 globally",
    benchmarkBadges: ["Research public", "Science-visible", "Calm Sweden option"],
    rankingContext:
      "Umea is not a pure prestige pick. It starts making sense when the student wants Sweden to feel academically serious, lower-pressure, and more community-driven than the bigger-city routes.",
  },
  "Stockholm School of Economics": {
    benchmarkBadges: ["Top 50 in economics (QS subject)", "Business specialist", "Employer-visible"],
    rankingContext:
      "SSE is a classic case where subject and employer reputation matter more than a generic overall university ranking. For business, economics, and finance-minded students, that specialist signal is the real value.",
  },
  "Tohoku University": {
    qsGlobal: "#109 globally",
    benchmarkBadges: ["QS top 110", "Japan research public", "Engineering-friendly"],
    rankingContext:
      "Tohoku is a strong Japanese research university that often makes more sense for serious students than louder brand chasing. The rank is solid, but the value is the academic seriousness plus the calmer city setting.",
  },
  "Institute of Science Tokyo": {
    benchmarkBadges: ["Top 10 in engineering/tech subjects", "Tokyo tech flagship", "Subject-led elite"],
    rankingContext:
      "Institute of Science Tokyo is another case where subject strength matters more than a generic overall-rank conversation. For engineering and computing students, the technical signal is the real decision driver.",
  },
  "Keio University": {
    qsGlobal: "#=215 globally",
    benchmarkBadges: ["Tokyo private elite", "Employer-visible", "Business strong"],
    rankingContext:
      "Keio is more about network and social recognition than raw global-rank power. For business-minded students, that can still be extremely meaningful.",
  },
  "University of Tsukuba": {
    qsGlobal: "#=350 globally",
    benchmarkBadges: ["Research public", "Science-city option", "Value Japan"],
    rankingContext:
      "Tsukuba is not a glamour-rank choice. It matters when the student wants Japan to stay research-oriented, calmer, and more budget-disciplined than the Tokyo prestige routes.",
  },
  "Nagoya University": {
    qsGlobal: "#164 globally",
    benchmarkBadges: ["Research public", "Engineering-friendly", "Balanced Japan option"],
    rankingContext:
      "Nagoya is the kind of Japanese university that often makes more sense once the student stops chasing only Tokyo prestige and starts valuing engineering depth plus a more practical city rhythm.",
  },
  "Tokyo Metropolitan University": {
    qsGlobal: "#1001-1200 globally",
    benchmarkBadges: ["Tokyo public", "Broad-access option", "Value city route"],
    rankingContext:
      "Tokyo Metropolitan is not a prestige-rank choice. It matters when a student wants Tokyo access inside a more practical public-university story and is willing to value fit over headline rank.",
  },
  "Osaka Metropolitan University": {
    qsGlobal: "#901-950 globally",
    benchmarkBadges: ["City public", "Value Japan", "Osaka access"],
    rankingContext:
      "Osaka Metropolitan is best read as a city-access and practicality option. It becomes useful when the student wants Japan to stay urban but more grounded than the flagship names.",
  },
  "Fudan University": {
    qsGlobal: "#30 globally",
    benchmarkBadges: ["QS top 30", "Shanghai elite", "Broad flagship"],
    rankingContext:
      "Fudan is one of China's strongest all-round prestige signals. It is especially compelling for students who want a recognized elite name in a major commercial city.",
  },
  "Zhejiang University": {
    qsGlobal: "#49 globally",
    benchmarkBadges: ["QS top 50", "China tech powerhouse", "Research-heavy"],
    rankingContext:
      "Zhejiang sits in the upper global tier where the number itself already changes how families read the option. It becomes especially serious for engineering, computing, and research-led paths.",
  },
  "Tongji University": {
    qsGlobal: "#=177 globally",
    benchmarkBadges: ["Architecture-visible", "Shanghai technical", "Urban engineering"],
    rankingContext:
      "Tongji is strongest when the student values Shanghai plus technical and design-adjacent strength more than a pure top-50 global-rank label.",
  },
  "Sun Yat-sen University": {
    qsGlobal: "#=276 globally",
    benchmarkBadges: ["Large research public", "South China flagship", "Broad ecosystem"],
    rankingContext:
      "Sun Yat-sen becomes attractive when the student wants a big Chinese university ecosystem and southern-city energy without automatically paying for Beijing or Shanghai prestige.",
  },
  "Wuhan University": {
    qsGlobal: "#186 globally",
    benchmarkBadges: ["Historic China public", "Large ecosystem", "Balanced value"],
    rankingContext:
      "Wuhan is useful when the student wants a serious Chinese university ecosystem with a more grounded cost-and-city story than the top prestige metros.",
  },
  "Nanjing University": {
    qsGlobal: "#=103 globally",
    benchmarkBadges: ["QS top 110", "China academic flagship", "Balanced elite"],
    rankingContext:
      "Nanjing is one of the Chinese universities that can feel smarter than louder prestige chasing. The rank is strong, but the calmer city logic is part of what makes it appealing.",
  },
  "Harbin Institute of Technology": {
    qsGlobal: "#256 globally",
    benchmarkBadges: ["Engineering-first", "China tech specialist", "Value technical"],
    rankingContext:
      "Harbin Institute of Technology is more persuasive for engineering-minded students than for general brand chasers. The technical identity is the point, especially when the student can tolerate the climate trade-off.",
  },
  "Renmin University of China": {
    qsGlobal: "#=566 globally",
    benchmarkBadges: ["Policy and economics visible", "Beijing social-science brand", "Subject-skewed value"],
    rankingContext:
      "Renmin is one of the clearest examples of a university that can matter much more in specific fields like economics, policy, and business than its overall global rank alone suggests.",
  },
  "Xiamen University": {
    qsGlobal: "#362 globally",
    theGlobal: "Top 400 globally",
    benchmarkBadges: ["China value", "Business-capable", "Scholarship-aware"],
    rankingContext:
      "Xiamen is more useful as a value-and-liveability China option than as a pure headline rank play, which is often exactly why it deserves a closer look.",
  },
};

const cityRealitySnapshots: Record<string, CityRealitySnapshot> = {
  Munich: {
    locationLine: "Munich, Bavaria, southern Germany",
    weather: "Cold winters, mild summers, and one of the more liveable but expensive city climates in Germany.",
    knownFor: "Engineering, automotive and tech prestige, clean urban systems, and a very premium city reputation.",
    partTimeMarket: "Part-time work exists, but the real challenge is surviving Munich rent without overestimating how much student work can solve.",
    cityHook:
      "Munich feels polished, high-trust, and globally legible. It is exciting, but it is not a city where vague budgeting survives for long.",
    communityPulse:
      "Students usually talk about the same trade-off here: strong brand, strong internships, and very real rent pressure from the start.",
  },
  Aachen: {
    locationLine: "Aachen, western Germany near Belgium and the Netherlands",
    weather: "Cool, grey, and manageable for most students, with fewer weather extremes than many northern European cities.",
    knownFor: "Engineering identity, cross-border location, and a concentrated student city feel.",
    partTimeMarket: "The city is smaller, so part-time work is more modest than Berlin or Munich, but the overall budget can still be more survivable.",
    cityHook:
      "Aachen feels less glamorous than the big-name cities, but that is part of why many engineering students quietly make it work better.",
    communityPulse:
      "Public student discussions usually frame Aachen as academically serious, calmer, and easier to budget than the louder German tech cities.",
  },
  Berlin: {
    locationLine: "Berlin, Germany's capital city",
    weather: "Cold, grey winters and pleasant summers, with a longer urban adjustment period than many smaller university towns.",
    knownFor: "Startups, politics, international communities, creative work, and a fast-moving housing market.",
    partTimeMarket: "The city offers more part-time possibilities than many German towns, but competition and rent pressure eat into that advantage quickly.",
    cityHook:
      "Berlin sells possibility very well. The real question is whether the student can turn that possibility into a disciplined, affordable routine.",
    communityPulse:
      "Students often say Berlin feels exciting and opportunity-rich, but housing and admin stress can wear you down if you arrive underprepared.",
  },
  Mannheim: {
    locationLine: "Mannheim, Baden-Württemberg, southwest Germany",
    weather: "Moderate seasons with warmer summers than many northern German cities.",
    knownFor: "Business reputation, employer visibility, and a practical city layout that feels more focused than flashy.",
    partTimeMarket: "The part-time market is decent, especially around services and student work, but the city's real strength is that the budget is usually less hostile than Munich or Berlin.",
    cityHook:
      "Mannheim is the kind of place that starts looking more attractive the moment a family stops chasing only famous city names.",
    communityPulse:
      "Students usually describe Mannheim as focused and efficient: less hype, stronger business identity, and fewer distractions from the main academic goal.",
  },
  Toronto: {
    locationLine: "Toronto, Ontario, Canada's largest city",
    weather: "Cold winters, warm summers, and a year-round cost of living that students feel immediately.",
    knownFor: "Finance, immigration pathways, huge international communities, and career exposure in a major Canadian city.",
    partTimeMarket: "The city has plenty of part-time work, but rent is so high that students constantly warn against treating those jobs as a rescue plan.",
    cityHook:
      "Toronto is where many Bangladeshi students imagine opportunity first. It is also where budget mistakes become visible fastest.",
    communityPulse:
      "Student forums keep returning to the same point: Toronto offers options, but cost pressure can quietly dominate the whole degree experience.",
  },
  Edmonton: {
    locationLine: "Edmonton, Alberta, western Canada",
    weather: "Long, cold winters and a dry continental climate that takes real adjustment for many newcomers.",
    knownFor: "Public-sector and energy-linked economy, spacious city feel, and a more survivable cost base than Toronto or Vancouver.",
    partTimeMarket: "Part-time work is possible, and the lower rent pressure helps, but the city's calmer pace means students need to be intentional rather than passive.",
    cityHook:
      "Edmonton does not sell itself with glamour. It wins when the student wants a serious Canadian public university without the hardest city-cost story.",
    communityPulse:
      "Students often frame Edmonton as colder but more realistic: less dream-city shine, more room to keep the plan financially alive.",
  },
  "St. John's": {
    locationLine: "St. John's, Newfoundland and Labrador, eastern Canada",
    weather: "Windy, wet, cold, and often harder climatically than first-time applicants expect.",
    knownFor: "A smaller city atmosphere, coastal identity, and a much softer overall cost story than Canada's premium markets.",
    partTimeMarket: "The job market is smaller, so students usually treat part-time work as support rather than something they can fully rely on.",
    cityHook:
      "St. John's is not for students chasing a giant-city brand. It is for students who care about staying afloat while studying in Canada.",
    communityPulse:
      "Public student conversations usually frame Memorial as a value choice with a smaller-city trade-off, not a prestige race.",
  },
  Birmingham: {
    locationLine: "Birmingham, England, United Kingdom",
    weather: "Typical UK weather: cool, cloudy, and manageable, with fewer extremes than many North American destinations.",
    knownFor: "A major UK city, transport links, large student population, and better value than London for many applicants.",
    partTimeMarket: "There is usually enough city-side part-time work to help with cash flow, but not enough to excuse a weak first-year budget.",
    cityHook:
      "Birmingham is often where the UK starts feeling more realistic: still branded, still urban, but not automatically crushed by London prices.",
    communityPulse:
      "Students often say Birmingham gives them a proper UK city experience without the same monthly panic that London can create.",
  },
  Sheffield: {
    locationLine: "Sheffield, South Yorkshire, United Kingdom",
    weather: "Cool, damp, and often grey, but generally easier to live through than harsher continental winters.",
    knownFor: "A student city, engineering tradition, and a friendlier cost story than bigger southern UK cities.",
    partTimeMarket: "Students usually find enough casual work to help, but the bigger advantage is simply that Sheffield is often more budget-friendly to begin with.",
    cityHook:
      "Sheffield feels less performative than some UK cities. It is often attractive precisely because it stays practical.",
    communityPulse:
      "Student voice around Sheffield usually sounds grounded: good student life, decent value, and a city that feels easier to settle into.",
  },
  Glasgow: {
    locationLine: "Glasgow, Scotland, United Kingdom",
    weather: "Cool, rainy, and grey in a very recognizable Scottish way.",
    knownFor: "A big student culture, strong city identity, and more breathing room on cost than London-led shortlists.",
    partTimeMarket: "The city has enough part-time activity to help students, but families still need to model the full budget honestly.",
    cityHook:
      "Glasgow often surprises students by feeling more liveable and more human than they expected from a globally known UK university city.",
    communityPulse:
      "Students regularly talk about Glasgow as a place with personality and community, but they still warn that one-year UK timelines can feel financially intense.",
  },
  Melbourne: {
    locationLine: "Melbourne, Victoria, Australia",
    weather: "Mild winters, warm summers, and famously changeable day-to-day weather.",
    knownFor: "Culture, sport, international student life, and a strong professional ecosystem.",
    partTimeMarket: "Part-time work exists, but students constantly mention the same issue: Melbourne is appealing enough to hide how expensive daily life really is.",
    cityHook:
      "Melbourne feels global very quickly. The risk is that students fall in love with the city before they fully cost it out in BDT.",
    communityPulse:
      "Public student conversations often praise Melbourne's lifestyle and opportunity while warning that rent and daily expenses can drain the experience fast.",
  },
  Adelaide: {
    locationLine: "Adelaide, South Australia",
    weather: "Warm, dry summers and milder winters than many European or North American destinations.",
    knownFor: "A calmer Australian city, public-health and research strength, and a more manageable cost story than Sydney or Melbourne.",
    partTimeMarket: "Part-time work is usually possible, but the main attraction is that the city can feel more budget-balanced before those earnings even start.",
    cityHook:
      "Adelaide is where Australia often starts looking less like a dream tax and more like a real plan.",
    communityPulse:
      "Students often describe Adelaide as quieter but easier to manage, especially for families that care about stability over hype.",
  },
  Brisbane: {
    locationLine: "Brisbane, Queensland, Australia",
    weather: "Warm, subtropical, and easier to handle for many students who dislike long cold winters.",
    knownFor: "A growing tech and services economy, outdoor lifestyle, and a softer price story than Sydney.",
    partTimeMarket: "There is a real city job market here, but students still warn that Australia only feels manageable when the underlying budget is already decent.",
    cityHook:
      "Brisbane sells sunshine and opportunity. The better question is whether it gives enough value for the total money being spent.",
    communityPulse:
      "Students usually describe Brisbane as livable and active, with less stress than Sydney but still not a place to arrive underfunded.",
  },
  Phoenix: {
    locationLine: "Phoenix, Arizona, United States",
    weather: "Extremely hot summers, mild winters, and a climate that some students love and others genuinely struggle with.",
    knownFor: "A fast-growing metro area, large public-university ecosystem, and an innovation-heavy regional economy.",
    partTimeMarket: "Part-time work exists, but the real advantage is the size of the wider metro economy rather than easy student cash.",
    cityHook:
      "Phoenix feels big, spread out, and full of movement. Students who like scale and practicality often do better here than those expecting a classic college-town story.",
    communityPulse:
      "Student discussions often mention heat, commuting, and opportunity in the same breath: workable, but only with a realistic daily-life plan.",
  },
  Chicago: {
    locationLine: "Chicago, Illinois, United States",
    weather: "Cold, windy winters and warm summers, with a more demanding climate than many first-time applicants expect.",
    knownFor: "A huge labor market, urban public-health ecosystem, and real professional exposure if the student is proactive.",
    partTimeMarket: "The city has part-time opportunity, but transport, rent, and general urban cost mean earnings disappear quickly if the student is not careful.",
    cityHook:
      "Chicago feels serious. It can be excellent for exposure, but it punishes vague planning.",
    communityPulse:
      "Students usually talk about Chicago as opportunity-rich but heavy: strong city, real movement, and no patience for weak budgeting.",
  },
  Arlington: {
    locationLine: "Arlington, Texas, in the Dallas-Fort Worth metroplex",
    weather: "Very hot summers, mild winters, and a car-oriented environment.",
    knownFor: "Practical value, access to the wider Dallas-Fort Worth economy, and a more affordable US metro entry point.",
    partTimeMarket: "The surrounding metro economy creates work potential, though students still need to be realistic about transport and scheduling.",
    cityHook:
      "Arlington is not a prestige city. It is the kind of place students choose when they want the US story without pretending money does not matter.",
    communityPulse:
      "Public student voice around UTA usually sounds pragmatic: decent value, good metro access, and a better fit for practical students than for dreamers chasing only brand.",
  },
  Seoul: {
    locationLine: "Seoul, South Korea's capital city",
    weather: "Hot summers, cold winters, and a fast urban rhythm that takes adjustment.",
    knownFor: "Major employers, dense public transport, high competition, and a huge concentration of universities and student life.",
    partTimeMarket: "The city has more part-time opportunity than smaller Korean cities, but language, schedule pressure, and rent shape what is actually usable.",
    cityHook:
      "Seoul feels exciting almost immediately. The real decision is whether the student can handle the pace, language friction, and cost together.",
    communityPulse:
      "Students often say Seoul gives them more opportunity and more pressure at the same time. The city can reward ambition, but it does not carry people gently.",
  },
  Stockholm: {
    locationLine: "Stockholm, Sweden's capital city",
    weather: "Long dark winters, mild summers, and a climate that affects mood and routine more than many first-time applicants expect.",
    knownFor: "Innovation, tech, sustainability image, and a very international professional environment.",
    partTimeMarket: "Part-time work exists, but housing and living costs are the louder part of the story, especially for students who do not speak Swedish.",
    cityHook:
      "Stockholm looks clean, modern, and globally attractive. It is also the place where Sweden's cost reality becomes impossible to ignore.",
    communityPulse:
      "Students often love the systems and city quality, but they repeatedly warn that housing scarcity and cost can dominate the whole experience.",
  },
  Lund: {
    locationLine: "Lund, southern Sweden near Malmö and Copenhagen",
    weather: "Cold, dark winters and mild summers, though often a little softer than northern Sweden.",
    knownFor: "A classic student-town feel, strong international campus culture, and easy regional links.",
    partTimeMarket: "Part-time opportunities exist, but the real value is usually the lower daily friction compared with Stockholm rather than easy earnings.",
    cityHook:
      "Lund feels academic in the best sense: smaller, focused, and easier to understand than many capital-city study options.",
    communityPulse:
      "Students usually describe Lund as internationally welcoming and more manageable than they expected, especially compared with bigger-city stress.",
  },
  Linkoping: {
    locationLine: "Linköping, east-central Sweden",
    weather: "Cold winters and pleasant summers, with a calmer overall rhythm than Stockholm.",
    knownFor: "Engineering, student-town structure, and close links to Sweden's industrial and science-park ecosystem.",
    partTimeMarket: "The part-time market is smaller, but students often tolerate that because the city is calmer and easier to budget.",
    cityHook:
      "Linköping is the type of city that makes sense once a student stops asking for the flashiest address and starts asking for a workable life.",
    communityPulse:
      "Public student discussion often frames Linköping as quietly strong: technically solid, lower-noise, and better for students who want to stay focused.",
  },
  Tokyo: {
    locationLine: "Tokyo, Japan's capital city",
    weather: "Hot, humid summers and cool winters, with a very fast urban pace.",
    knownFor: "Global corporate reach, research prestige, and one of the densest high-opportunity city environments in Asia.",
    partTimeMarket: "There are many jobs, but competition, commuting, and language realities mean students should not romanticize the ease of earning there.",
    cityHook:
      "Tokyo feels like a global flagship city because it is one. The trade-off is that everything becomes more intense there: cost, pace, and expectations.",
    communityPulse:
      "Students often say Tokyo is thrilling and exhausting at the same time. People who thrive there usually arrive with structure, not only excitement.",
  },
  Kyoto: {
    locationLine: "Kyoto, western Japan",
    weather: "Hot humid summers, chilly winters, and a more traditional city atmosphere than Tokyo.",
    knownFor: "Academic prestige, history, and a calmer but still serious Japanese university environment.",
    partTimeMarket: "Part-time work exists, especially in service and tourism-heavy areas, but it is rarely the core reason to choose Kyoto.",
    cityHook:
      "Kyoto feels older, quieter, and more deliberate than Tokyo, which can be exactly what some students need.",
    communityPulse:
      "Student voice around Kyoto often sounds respectful and research-oriented: beautiful city, strong academics, and a slower rhythm than the capital.",
  },
  Osaka: {
    locationLine: "Osaka, western Japan",
    weather: "Hot summers, mild winters, and a practical big-city climate.",
    knownFor: "Business energy, food culture, and a more grounded city personality than Tokyo.",
    partTimeMarket: "The city offers usable part-time work, and students often find the overall cost and daily routine a bit easier than Tokyo.",
    cityHook:
      "Osaka usually feels more practical than performative. That matters when a student wants Japan without the full Tokyo pressure package.",
    communityPulse:
      "Students often describe Osaka as friendlier and more livable than Tokyo, while still giving them real city access and momentum.",
  },
  Sapporo: {
    locationLine: "Sapporo, Hokkaido, northern Japan",
    weather: "Long snowy winters and cool summers, with one of the strongest climate shifts in the current shortlist.",
    knownFor: "Engineering and science depth, more space, and a calmer city profile than Tokyo or Osaka.",
    partTimeMarket: "The city is more limited than Japan's largest metros, but students often accept that because the cost and pace are less punishing.",
    cityHook:
      "Sapporo is where Japan can start feeling calmer and more breathable, especially for students who do not want to study in the capital.",
    communityPulse:
      "Public student conversations often mention snow, calm, and research focus together: demanding climate, but a more manageable daily life.",
  },
  Beijing: {
    locationLine: "Beijing, China's capital city",
    weather: "Hot summers, cold dry winters, and a more extreme annual cycle than many students expect.",
    knownFor: "Policy power, elite universities, huge research concentration, and major national institutions.",
    partTimeMarket: "The city has scale and opportunity, but international students still need to be realistic about language and the type of work actually open to them.",
    cityHook:
      "Beijing feels important. If a student wants elite academic and policy gravity, the city delivers that immediately.",
    communityPulse:
      "Students often describe Beijing as high-pressure but high-signal: academically powerful, administratively heavy, and not especially forgiving of indecision.",
  },
  Shanghai: {
    locationLine: "Shanghai, China's largest commercial city",
    weather: "Hot humid summers and cool winters, with a very fast city rhythm.",
    knownFor: "Finance, business, engineering-industry links, and one of Asia's most globally legible urban environments.",
    partTimeMarket: "There is opportunity, but students repeatedly say the city must be approached with a real budget and language-aware expectations.",
    cityHook:
      "Shanghai looks like global momentum. It is appealing, but it rewards students who come with a plan rather than a fantasy.",
    communityPulse:
      "Students usually talk about Shanghai as exciting and polished, but also expensive enough to punish casual budgeting quickly.",
  },
  Xiamen: {
    locationLine: "Xiamen, Fujian, southeast China",
    weather: "Warm, humid, and much gentler climatically than many northern Chinese cities.",
    knownFor: "Coastal liveability, calmer pace, and a more comfortable city feel for many first-time international students.",
    partTimeMarket: "The city is less intense than Beijing or Shanghai, so the appeal is usually about liveability and value rather than huge work-market upside.",
    cityHook:
      "Xiamen is interesting because it makes China feel more breathable. That matters for students who want a serious option without maximum city pressure.",
    communityPulse:
      "Public discussion around Xiamen often sounds calmer: less chaos, better liveability, and a softer landing than China's biggest cities.",
  },
  Freiburg: {
    locationLine: "Freiburg im Breisgau, Baden-Wurttemberg, southwest Germany",
    weather: "Milder and sunnier than many German cities, with a more comfortable daily rhythm for students who dislike long grey winters.",
    knownFor: "Sustainability culture, a liveable student-city feel, and proximity to France and Switzerland.",
    partTimeMarket: "The city is smaller than Berlin or Munich, so students usually treat work as support while enjoying a more manageable daily-cost pattern.",
    cityHook:
      "Freiburg often appeals to students who want Germany to feel balanced, not only efficient.",
    communityPulse:
      "Students usually describe Freiburg as calm, green, and easier to settle into than Germany's louder urban centers.",
  },
  Stuttgart: {
    locationLine: "Stuttgart, Baden-Wurttemberg, southwest Germany",
    weather: "Cool winters, warm summers, and a fairly comfortable southern German climate overall.",
    knownFor: "Automotive and industrial strength, engineering employers, and a serious practical-tech identity.",
    partTimeMarket: "The city has more engineering-linked opportunity than smaller German towns, but rent and general city cost still need to be modeled honestly.",
    cityHook:
      "Stuttgart makes most sense when the student cares about engineering ecosystem more than big-city glamour.",
    communityPulse:
      "Student conversations often describe Stuttgart as employer-linked and useful, but not especially cheap or dramatic.",
  },
  Darmstadt: {
    locationLine: "Darmstadt, Hesse, Germany",
    weather: "Cool winters and warm summers, with a manageable small-city climate for most students.",
    knownFor: "Engineering, applied science, and a focused technical-city character.",
    partTimeMarket: "Students usually read Darmstadt's work reality through nearby industry and the wider regional economy, not through a huge city job market.",
    cityHook:
      "Darmstadt is the kind of place students pick when they want Germany to stay technical and disciplined.",
    communityPulse:
      "Public discussion around Darmstadt usually sounds academically focused, calmer, and more purpose-driven than Berlin-style chatter.",
  },
  Bonn: {
    locationLine: "Bonn, North Rhine-Westphalia, Germany",
    weather: "Cool and manageable, with less edge than some harsher northern climates.",
    knownFor: "A polished smaller-city profile, policy institutions, and a respectable academic atmosphere.",
    partTimeMarket: "Work exists, but students usually think about Bonn more as a livable study city than a major part-time income engine.",
    cityHook:
      "Bonn often feels grown-up and steady, which can be a quiet advantage for students who want less noise.",
    communityPulse:
      "Students often describe Bonn as orderly and comfortable, with fewer distractions but also less city buzz.",
  },
  Cologne: {
    locationLine: "Cologne, North Rhine-Westphalia, Germany",
    weather: "Typical western German weather: cool, damp, and manageable for most students.",
    knownFor: "Media, large-city energy, and a broad student and employer ecosystem.",
    partTimeMarket: "There is more city-side work potential here than in many smaller German towns, but students still need a full budget that works before earnings.",
    cityHook:
      "Cologne feels more social and expressive than many German study cities, which can help the right student settle faster.",
    communityPulse:
      "Students usually talk about Cologne as a livelier German city with decent opportunity and a less intimidating feel than Berlin.",
  },
  Karlsruhe: {
    locationLine: "Karlsruhe, Baden-Wurttemberg, Germany",
    weather: "Relatively warm by German standards, with a gentler climate than many northern cities.",
    knownFor: "Engineering, computing, and a strong research-and-industry profile.",
    partTimeMarket: "Students often treat Karlsruhe as a technical city where internships and structured work matter more than casual service-job abundance.",
    cityHook:
      "Karlsruhe tends to win quietly: less hype, more technical seriousness, and a cleaner daily-life story.",
    communityPulse:
      "Student discussion often frames Karlsruhe as a focused engineering city that feels practical rather than flashy.",
  },
  Heidelberg: {
    locationLine: "Heidelberg, Baden-Wurttemberg, Germany",
    weather: "Moderate, with fairly mild seasons compared with more severe northern climates.",
    knownFor: "Historic prestige, research reputation, and a postcard-like student-city identity.",
    partTimeMarket: "The city is more about academic and research atmosphere than a huge part-time job market, so budgeting still needs discipline.",
    cityHook:
      "Heidelberg feels academically elegant. The risk is assuming elegance automatically means affordability.",
    communityPulse:
      "Students often describe Heidelberg as beautiful and respected, but still something that needs careful money planning.",
  },
  Vancouver: {
    locationLine: "Vancouver, British Columbia, Canada",
    weather: "Milder winters than much of Canada, but long wet periods and very high housing pressure.",
    knownFor: "Global city appeal, outdoors culture, and one of the strongest lifestyle brands in Canada.",
    partTimeMarket: "There is city-side work, but rent is so loud here that students rarely describe part-time income as enough protection by itself.",
    cityHook:
      "Vancouver is easy to want and hard to finance casually. That trade-off needs to be obvious early.",
    communityPulse:
      "Students often praise Vancouver's beauty and liveability while warning that housing cost can dominate the whole experience.",
  },
  Montreal: {
    locationLine: "Montreal, Quebec, Canada",
    weather: "Long, cold winters and warm summers, with a sharper seasonal swing than many students expect.",
    knownFor: "Student culture, relative value compared with Toronto or Vancouver, and a distinct bilingual environment.",
    partTimeMarket: "Part-time work exists, but language fit shapes how much of the market is realistically open to international students.",
    cityHook:
      "Montreal often looks like value inside a major Canadian city, but language and winter reality still matter a lot.",
    communityPulse:
      "Students usually describe Montreal as energetic and comparatively affordable, but they also flag the French-language layer quickly.",
  },
  Waterloo: {
    locationLine: "Waterloo, Ontario, Canada",
    weather: "Cold winters and warm summers, with a very typical Ontario seasonal pattern.",
    knownFor: "Tech and co-op culture, startup visibility, and a student city identity built around employability.",
    partTimeMarket: "The bigger story is not random part-time work but the career signal around co-op and employer access.",
    cityHook:
      "Waterloo matters when the student wants a tech-oriented study story, not a glamorous city story.",
    communityPulse:
      "Public discussion around Waterloo often sounds focused and pragmatic: less about lifestyle, more about internships and outcomes.",
  },
  Hamilton: {
    locationLine: "Hamilton, Ontario, Canada",
    weather: "Cold winters, warm summers, and a typical southern Ontario climate.",
    knownFor: "Health and research visibility, a large regional economy, and a more grounded cost story than Toronto.",
    partTimeMarket: "There is usable part-time work in the wider city region, but students still treat Hamilton more as a cost-control choice than a work-rich fantasy.",
    cityHook:
      "Hamilton often works when students want Ontario access without paying Toronto prices for every decision.",
    communityPulse:
      "Students usually describe Hamilton as practical and less shiny, but more believable for keeping the budget alive.",
  },
  Calgary: {
    locationLine: "Calgary, Alberta, Canada",
    weather: "Cold winters, bright summers, and a drier climate than many eastern Canadian cities.",
    knownFor: "Energy, business links, and a cleaner cost story than Toronto or Vancouver for many students.",
    partTimeMarket: "The city has work potential, but students still need a full plan because Calgary is not a cheap shortcut.",
    cityHook:
      "Calgary often reads as a more balanced Canadian city: still serious, but less punishing than the most expensive hubs.",
    communityPulse:
      "Students often describe Calgary as spacious, opportunity-linked, and easier to handle financially than Canada's premium cities.",
  },
  "London, Canada": {
    locationLine: "London, Ontario, Canada",
    weather: "Cold winters, warm summers, and a familiar inland Ontario climate.",
    knownFor: "A university-heavy city feel and a quieter alternative to Canada's largest metros.",
    partTimeMarket: "The local market is more limited than Toronto, so students usually value London for a calmer cost-and-study rhythm rather than job abundance.",
    cityHook:
      "London, Ontario is not trying to feel global. It works when the student wants a simpler Canadian study life.",
    communityPulse:
      "Students often describe London as manageable and student-oriented, though less exciting than the bigger-city routes.",
  },
  Ottawa: {
    locationLine: "Ottawa, Ontario, Canada",
    weather: "Very cold winters and warm summers, with a sharper winter reality than many applicants expect.",
    knownFor: "Government, policy, security, and a calmer capital-city atmosphere.",
    partTimeMarket: "There is work in the broader city, but students usually frame Ottawa around stability and structure more than hustle.",
    cityHook:
      "Ottawa is often a fit for students who want Canada to feel orderly and serious rather than flashy.",
    communityPulse:
      "Students often talk about Ottawa as clean, steady, and less chaotic than Toronto, though still expensive enough to require planning.",
  },
  Kingston: {
    locationLine: "Kingston, Ontario, Canada",
    weather: "Cold winters and warm summers, with a smaller-city Ontario rhythm.",
    knownFor: "A classic university-town feeling and a more contained student environment.",
    partTimeMarket: "The city is smaller, so work exists more as support than as a major financial safety net.",
    cityHook:
      "Kingston suits students who want a contained study atmosphere rather than a big-city identity.",
    communityPulse:
      "Students usually describe Kingston as academic, smaller, and easier to read than Canada's largest cities.",
  },
  Manchester: {
    locationLine: "Manchester, England, United Kingdom",
    weather: "Cool, rainy, and very recognizably northern English.",
    knownFor: "A major UK student city, employers, nightlife, and more day-to-day movement than many smaller UK options.",
    partTimeMarket: "There is real city-side work, but Manchester only feels manageable when the core budget was realistic from day one.",
    cityHook:
      "Manchester feels like momentum. That can be energizing, but it can also make students underestimate the monthly cost burn.",
    communityPulse:
      "Students often describe Manchester as lively and full of options, but still something that demands a serious budget and housing plan.",
  },
  Bristol: {
    locationLine: "Bristol, England, United Kingdom",
    weather: "Mild, damp, and fairly comfortable by UK standards.",
    knownFor: "A strong student city identity, creative industries, and a respected university ecosystem.",
    partTimeMarket: "Work exists, but rent pressure means students still need to arrive with a real first-year buffer.",
    cityHook:
      "Bristol often feels attractive because it is energetic without being London, but that does not make it cheap.",
    communityPulse:
      "Students usually talk about Bristol as exciting and student-friendly, with a cost story that can creep up on you.",
  },
  Nottingham: {
    locationLine: "Nottingham, England, United Kingdom",
    weather: "Cool and damp, with a fairly standard central-England climate.",
    knownFor: "A strong student population and a more balanced UK cost story than southern hotspots.",
    partTimeMarket: "Students usually find enough casual work to help, and the city's lower pressure can matter as much as the job availability itself.",
    cityHook:
      "Nottingham often feels like one of the more sensible UK trade-offs: real student life, less prestige tax.",
    communityPulse:
      "Student conversations often frame Nottingham as livable and student-heavy, without the same intensity as the UK's biggest-city routes.",
  },
  Coventry: {
    locationLine: "Coventry, England, United Kingdom",
    weather: "Cool, grey, and manageable for most students.",
    knownFor: "A university-centered environment and easy access to the broader Midlands region.",
    partTimeMarket: "The local market is usable, but many students value Coventry more for its relative cost position than for big-city work upside.",
    cityHook:
      "Coventry makes sense when the student wants the UK to stay functional rather than performative.",
    communityPulse:
      "Students often describe Coventry as practical and less glamorous, which is exactly why some budgets survive there better.",
  },
  Leeds: {
    locationLine: "Leeds, England, United Kingdom",
    weather: "Cool, rainy, and fairly typical of northern England.",
    knownFor: "A major student city, business and service-sector activity, and a broad urban lifestyle.",
    partTimeMarket: "Leeds offers more part-time possibility than smaller towns, but students still need a complete budget that works without heroics.",
    cityHook:
      "Leeds tends to feel active and student-friendly without requiring a London-sized budget.",
    communityPulse:
      "Students usually describe Leeds as social, large enough to stay interesting, and still more manageable than the UK's most expensive cities.",
  },
  Durham: {
    locationLine: "Durham, England, United Kingdom",
    weather: "Cool and often grey, with a smaller northern England city feel.",
    knownFor: "Collegiate prestige and a concentrated university-town identity.",
    partTimeMarket: "The city is small, so students should treat work as a limited support layer rather than the main financial plan.",
    cityHook:
      "Durham is mostly about brand, atmosphere, and academic identity, not a big-city opportunity story.",
    communityPulse:
      "Students often describe Durham as beautiful and academically strong, but smaller and less flexible for everyday earning.",
  },
  Southampton: {
    locationLine: "Southampton, England, United Kingdom",
    weather: "Milder than many northern UK cities, with a coastal southern-English feel.",
    knownFor: "Engineering, port-city identity, and a reasonable balance between student life and urban access.",
    partTimeMarket: "Students usually find enough city-side work to help, though not enough to rescue weak budgeting.",
    cityHook:
      "Southampton can feel more practical than prestige-led UK routes while still offering a serious university ecosystem.",
    communityPulse:
      "Public student discussion often frames Southampton as balanced and useful, with less pressure than London-heavy shortlists.",
  },
  "London, United Kingdom": {
    locationLine: "London, England, United Kingdom",
    weather: "Mild by international standards, but often grey and damp across much of the year.",
    knownFor: "Global employers, enormous international visibility, and the most obvious prestige-and-opportunity magnet in the UK.",
    partTimeMarket: "There is work almost everywhere, but London is the city where students most often discover that work does not automatically cancel the cost problem.",
    cityHook:
      "London can make a university feel world-class before the student has even checked the rent. That is exactly why it needs discipline.",
    communityPulse:
      "Students regularly talk about London as exciting and professionally rich, but brutally expensive if the budget story was vague.",
  },
  Sydney: {
    locationLine: "Sydney, New South Wales, Australia",
    weather: "Warm summers, mild winters, and a highly attractive outdoor-city climate.",
    knownFor: "Global city status, employer visibility, and one of Australia's strongest prestige-and-lifestyle brands.",
    partTimeMarket: "The city has work, but Sydney is one of the clearest examples of why part-time potential should never be confused with affordability.",
    cityHook:
      "Sydney is easy to want. The harder question is whether the numbers still look sane after the dream effect wears off.",
    communityPulse:
      "Students usually describe Sydney as exciting and opportunity-rich, but they warn almost immediately about rent and daily cost pressure.",
  },
  Canberra: {
    locationLine: "Canberra, Australian Capital Territory, Australia",
    weather: "Warm summers, cool winters, and a calmer climate-and-city rhythm than Sydney or Melbourne.",
    knownFor: "Government, policy, and a quieter but academically serious environment.",
    partTimeMarket: "The city is more limited than Australia's biggest metros, so students usually choose Canberra for focus and structure rather than hustle.",
    cityHook:
      "Canberra often suits students who want Australia to feel orderly and study-led, not constantly overstimulating.",
    communityPulse:
      "Students often describe Canberra as quiet and serious, with less distraction but also less city energy than Melbourne or Sydney.",
  },
  Perth: {
    locationLine: "Perth, Western Australia",
    weather: "Warm, sunny, and more comfortable climatically for many students than colder northern destinations.",
    knownFor: "A more isolated major-city route, mining-linked economy, and a calmer daily pace than the east coast hubs.",
    partTimeMarket: "Perth offers opportunity, but distance and living costs mean students still need the base budget to be solid.",
    cityHook:
      "Perth can feel like a cleaner, calmer Australian option for students who do not need Sydney or Melbourne energy.",
    communityPulse:
      "Students often describe Perth as more relaxed and spacious, though less connected to the east-coast university buzz.",
  },
  Tempe: {
    locationLine: "Tempe, Arizona, inside the Phoenix metro area",
    weather: "Extremely hot for much of the year, with mild winters and a dry desert climate.",
    knownFor: "A large student presence, access to the Phoenix economy, and a practical metro-university setup.",
    partTimeMarket: "Students usually read Tempe's work market through the wider Phoenix area rather than through a tiny standalone city economy.",
    cityHook:
      "Tempe is where ASU starts feeling concrete: less fantasy campus, more metro-scale student life.",
    communityPulse:
      "Students usually talk about heat, scale, and convenience together when describing Tempe and the wider ASU routine.",
  },
  Berkeley: {
    locationLine: "Berkeley, California, in the San Francisco Bay Area",
    weather: "Mild and comfortable for much of the year, with less weather stress than many North American study cities.",
    knownFor: "Research prestige, activism, and direct Bay Area access.",
    partTimeMarket: "The surrounding economy is huge, but the broader Bay Area cost structure means students should be extremely sober about affordability.",
    cityHook:
      "Berkeley feels intellectually powerful. It also sits inside one of the most expensive ecosystems in the shortlist.",
    communityPulse:
      "Students usually describe Berkeley as inspiring and intense, with a cost story that never really stays in the background.",
  },
  "Ann Arbor": {
    locationLine: "Ann Arbor, Michigan, United States",
    weather: "Cold winters, warm summers, and a classic Midwestern university-town climate.",
    knownFor: "A very strong public-university identity, college-town energy, and employer respect.",
    partTimeMarket: "Students typically find campus and local work, but the stronger story is the university network rather than casual city earning.",
    cityHook:
      "Ann Arbor is one of the clearest 'serious public university town' stories in the US.",
    communityPulse:
      "Students often describe Ann Arbor as academically strong, contained, and easier to navigate than giant US metro routes.",
  },
  "West Lafayette": {
    locationLine: "West Lafayette, Indiana, United States",
    weather: "Cold winters, hot summers, and a fairly standard Midwestern seasonal cycle.",
    knownFor: "Engineering focus and a strong campus-centered environment.",
    partTimeMarket: "The city is driven by the university, so students generally treat work as campus-linked support rather than a broad urban market.",
    cityHook:
      "West Lafayette makes sense when the student wants the US story to stay engineering-first.",
    communityPulse:
      "Public student discussion usually sounds practical here: campus-centered, academically heavy, and less about city life.",
  },
  Pittsburgh: {
    locationLine: "Pittsburgh, Pennsylvania, United States",
    weather: "Cold winters, warm summers, and a cloudier overall feel than many applicants expect.",
    knownFor: "Engineering, robotics, healthcare, and a more grounded post-industrial city story.",
    partTimeMarket: "The city has opportunity, but students usually talk more about internships and ecosystem than about easy casual income.",
    cityHook:
      "Pittsburgh often works because it feels serious without needing to feel glamorous.",
    communityPulse:
      "Students usually describe Pittsburgh as research-heavy and practical, with more substance than image.",
  },
  Boston: {
    locationLine: "Boston, Massachusetts, United States",
    weather: "Cold winters and warm summers, with a fast, dense city rhythm.",
    knownFor: "Elite universities, healthcare, startups, and employer concentration.",
    partTimeMarket: "The opportunity is real, but Boston is another city where the cost side can easily outrun the romance of the opportunity side.",
    cityHook:
      "Boston feels academically loaded from the first day. The trade-off is that almost everything around that prestige costs more too.",
    communityPulse:
      "Students often describe Boston as full of academic and career energy, but very unforgiving if the money plan was soft.",
  },
  Madison: {
    locationLine: "Madison, Wisconsin, United States",
    weather: "Cold winters and warm summers, with a classic northern US campus-town climate.",
    knownFor: "A strong public-university culture and a balanced college-town feel.",
    partTimeMarket: "Students usually find enough campus-linked work to help, though the wider city is not the main reason to choose Madison.",
    cityHook:
      "Madison often appeals to students who want a respected US public without needing a giant-city environment.",
    communityPulse:
      "Public student discussion usually frames Madison as strong, manageable, and more humane than some larger US routes.",
  },
  "Chapel Hill": {
    locationLine: "Chapel Hill, North Carolina, United States",
    weather: "Hot summers, mild winters, and a much softer climate than many northern US cities.",
    knownFor: "A classic college-town atmosphere and strong public-university reputation.",
    partTimeMarket: "The work market is more regional and campus-linked than huge-city-driven, so students still need a stable base budget.",
    cityHook:
      "Chapel Hill is often attractive because it feels readable: one strong university, one contained town, fewer distractions.",
    communityPulse:
      "Students usually describe Chapel Hill as academically serious but calmer than larger urban US options.",
  },
  "Los Angeles": {
    locationLine: "Los Angeles, California, United States",
    weather: "Warm, sunny, and outwardly easy to love, especially for first-time visitors.",
    knownFor: "Global entertainment, huge metro scale, and one of the loudest prestige-and-lifestyle brands in the US.",
    partTimeMarket: "There is opportunity, but transport and living costs make Los Angeles a place where part-time income disappears quickly without discipline.",
    cityHook:
      "Los Angeles can make the whole study-abroad plan feel glamorous before the student has truly costed the daily reality.",
    communityPulse:
      "Students often say LA is exciting and wide-open, but expensive and logistically tiring if you arrive without structure.",
  },
  Gainesville: {
    locationLine: "Gainesville, Florida, United States",
    weather: "Hot, humid, and much warmer year-round than most northern study destinations.",
    knownFor: "A university-town structure and a more contained everyday environment than giant US cities.",
    partTimeMarket: "The local market is more campus-linked and smaller-scale, so students usually treat work as support rather than a big-city opportunity engine.",
    cityHook:
      "Gainesville tends to suit students who want the US to feel more campus-based and less urban-chaotic.",
    communityPulse:
      "Public student discussion often frames Gainesville as practical and student-centered, though not especially cosmopolitan.",
  },
  Daegu: {
    locationLine: "Daegu, South Korea",
    weather: "Hot summers and cold winters, with a strong seasonal swing.",
    knownFor: "A major regional city with lower daily pressure than Seoul.",
    partTimeMarket: "The market is smaller than Seoul's, but students often accept that because the overall city pace and cost feel more manageable.",
    cityHook:
      "Daegu becomes attractive when the student wants Korea without Seoul-level intensity.",
    communityPulse:
      "Students often describe Daegu as calmer and more affordable-feeling than Seoul, though with fewer headline opportunities.",
  },
  Pohang: {
    locationLine: "Pohang, South Korea",
    weather: "Warm summers, cool winters, and a more coastal climate than Seoul.",
    knownFor: "A focused tech-and-industry environment rather than a giant-city student life.",
    partTimeMarket: "Work is more limited locally, so students usually read Pohang through academic focus rather than city hustle.",
    cityHook:
      "Pohang is for students who care more about technical environment than metropolitan excitement.",
    communityPulse:
      "Public student voice around Pohang usually sounds niche and academic: quieter city, serious work, less lifestyle spectacle.",
  },
  Daejeon: {
    locationLine: "Daejeon, South Korea",
    weather: "Hot summers and cold winters, with a more moderate pace than Seoul.",
    knownFor: "Research institutes, science-and-tech identity, and a calmer daily environment.",
    partTimeMarket: "The city offers less breadth than Seoul, but students often like Daejeon because it feels easier to stay focused.",
    cityHook:
      "Daejeon often suits students who want Korea to feel research-led and less socially exhausting.",
    communityPulse:
      "Students often describe Daejeon as study-centered and comparatively manageable, especially for technical tracks.",
  },
  Uppsala: {
    locationLine: "Uppsala, Sweden",
    weather: "Cold, dark winters and mild summers, with a classic central-Sweden climate.",
    knownFor: "Historic student culture and a strong university-town identity.",
    partTimeMarket: "The work market is smaller than Stockholm's, so students usually value Uppsala for campus life and manageable structure more than earnings.",
    cityHook:
      "Uppsala feels like a true university town, which can make Sweden easier to understand for first-time applicants.",
    communityPulse:
      "Students often describe Uppsala as academic, social, and easier to navigate than the capital-city routes.",
  },
  Gothenburg: {
    locationLine: "Gothenburg, Sweden's west coast",
    weather: "Cool, damp, and often windy, with a softer big-city feel than Stockholm.",
    knownFor: "Industry, design, and a major-city option with a less polished but often more relaxed atmosphere than the capital.",
    partTimeMarket: "The city has opportunity, but housing and language still shape what students can really use.",
    cityHook:
      "Gothenburg often appeals to students who want Sweden's city advantages without Stockholm's full pressure package.",
    communityPulse:
      "Students usually describe Gothenburg as more relaxed and grounded than Stockholm, while still giving them real city life.",
  },
  Lulea: {
    locationLine: "Lulea, northern Sweden",
    weather: "Very cold, dark winters and short bright summers, with one of the toughest climates in the shortlist.",
    knownFor: "Northern engineering, tech experimentation, and a smaller focused student environment.",
    partTimeMarket: "The local market is limited, so students choose Lulea more for the academic fit than for city-side earning.",
    cityHook:
      "Lulea is the kind of place students only keep when they are serious about the actual fit, not just the country brand.",
    communityPulse:
      "Public student conversations usually mention climate first and calm second: demanding, but sometimes exactly right for focused study.",
  },
  Umea: {
    locationLine: "Umea, northern Sweden",
    weather: "Cold winters, short days in season, and a more demanding climate than southern Sweden.",
    knownFor: "A compact student-city feel and a calmer academic environment.",
    partTimeMarket: "Students do not usually choose Umea for work abundance; they choose it because the study life can feel more focused and manageable.",
    cityHook:
      "Umea makes sense when the student values stability and concentration more than prestige-city energy.",
    communityPulse:
      "Students usually describe Umea as smaller, colder, and more community-driven than the bigger Swedish cities.",
  },
  Boras: {
    locationLine: "Boras, southwest Sweden",
    weather: "Cold winters and mild summers, with a calmer smaller-city rhythm than Stockholm or Gothenburg.",
    knownFor: "A more local city profile and a practical study environment.",
    partTimeMarket: "The market is modest, so the city tends to appeal more on manageability than on earning potential.",
    cityHook:
      "Boras is the kind of option students look at when they stop chasing only famous addresses.",
    communityPulse:
      "Public student discussion around Boras usually sounds low-drama and practical, which can be a strength for budget-sensitive applicants.",
  },
  Sendai: {
    locationLine: "Sendai, northeastern Japan",
    weather: "Cold winters, warm summers, and a more moderate big-city rhythm than Tokyo.",
    knownFor: "A large regional academic center and a calmer urban environment.",
    partTimeMarket: "There is city work, but students usually value Sendai more for liveability than for major earning upside.",
    cityHook:
      "Sendai often works when a student wants Japan to feel serious without feeling overwhelming.",
    communityPulse:
      "Students usually describe Sendai as a comfortable Japanese city for study, with less noise than the capital routes.",
  },
  Nagoya: {
    locationLine: "Nagoya, central Japan",
    weather: "Hot summers and cool winters, with a very practical large-city climate and rhythm.",
    knownFor: "Manufacturing and engineering links, and a more workmanlike city feel than Tokyo or Osaka.",
    partTimeMarket: "The city has usable work opportunity, but students often choose Nagoya more for technical fit and city balance.",
    cityHook:
      "Nagoya is not trying to charm students. It often wins by being useful.",
    communityPulse:
      "Students often describe Nagoya as practical, industry-linked, and less distracting than Japan's showier city options.",
  },
  Tsukuba: {
    locationLine: "Tsukuba, Ibaraki, Japan",
    weather: "Hot summers and cool winters, with a calmer suburban-science-city routine.",
    knownFor: "Research institutes, science-city planning, and a quieter academic environment.",
    partTimeMarket: "The local market is modest, so students usually think about Tsukuba through academics and quality of life rather than city earnings.",
    cityHook:
      "Tsukuba often makes sense when the student wants Japan to feel research-heavy and less chaotic.",
    communityPulse:
      "Public student discussion usually frames Tsukuba as quiet, academically serious, and easier to focus in than Tokyo.",
  },
  Hangzhou: {
    locationLine: "Hangzhou, Zhejiang, China",
    weather: "Hot humid summers and cool winters, with a gentler image than Beijing but still a serious large-city rhythm.",
    knownFor: "Tech companies, scenic city branding, and a high-profile eastern China growth story.",
    partTimeMarket: "The city has opportunity, but students still need a realistic language-aware view of what work is actually accessible.",
    cityHook:
      "Hangzhou looks polished and modern, which helps, but it still rewards students who arrive with a concrete plan.",
    communityPulse:
      "Students usually describe Hangzhou as livable and promising, with a softer feel than Shanghai while still being ambitious.",
  },
  Wuhan: {
    locationLine: "Wuhan, Hubei, central China",
    weather: "Very hot summers and cool winters, with a stronger seasonal swing than some coastal cities.",
    knownFor: "A major university cluster and a large inland-city academic ecosystem.",
    partTimeMarket: "The city is big enough to feel active, but many students still read Wuhan through affordability and scale rather than premium-city branding.",
    cityHook:
      "Wuhan often matters because it gives access to a serious university ecosystem without Beijing or Shanghai pressure.",
    communityPulse:
      "Public discussion around Wuhan usually sounds more practical than prestige-led: large ecosystem, real options, fewer glamour narratives.",
  },
  Nanjing: {
    locationLine: "Nanjing, Jiangsu, China",
    weather: "Hot summers and cool winters, with a substantial city rhythm that is still calmer than China's most intense hubs.",
    knownFor: "History, strong universities, and a more balanced academic-city profile.",
    partTimeMarket: "There is city activity, but students often keep Nanjing on the list because it feels more livable than the biggest prestige metros.",
    cityHook:
      "Nanjing often works when the student wants a serious Chinese university city without maximum noise.",
    communityPulse:
      "Students often describe Nanjing as balanced and academically strong, with a more humane feel than the most pressured mega-cities.",
  },
  Harbin: {
    locationLine: "Harbin, Heilongjiang, northeast China",
    weather: "Very cold winters and short warmer seasons, with one of the harshest climates in the shortlist.",
    knownFor: "Engineering, heavy industry links, and a no-nonsense city identity.",
    partTimeMarket: "The local market is not the main attraction; students usually read Harbin through technical fit and value.",
    cityHook:
      "Harbin only makes sense when the student is genuinely comfortable trading climate softness for engineering seriousness.",
    communityPulse:
      "Public student discussions usually mention cold first, value second, and technical focus third when talking about Harbin.",
  },
  Guangzhou: {
    locationLine: "Guangzhou, Guangdong, southern China",
    weather: "Warm, humid, and easier climatically for many students than northern China.",
    knownFor: "Business, trade, manufacturing links, and a huge southern-China urban economy.",
    partTimeMarket: "The city has energy and opportunity, but students still need realistic assumptions about language and accessible work.",
    cityHook:
      "Guangzhou often appeals because it feels commercially alive without the same global-price aura as Shanghai.",
    communityPulse:
      "Students usually describe Guangzhou as active and practical, with strong business energy and a comparatively livable southern-city feel.",
  },
};

function fallbackCommunitySources(
  universityName: string,
  city: string,
): SourceRecord[] {
  const redditUniversity = `https://www.reddit.com/search/?q=${encodeURIComponent(
    `${universityName} international student`,
  )}`;
  const redditCity = `https://www.reddit.com/search/?q=${encodeURIComponent(
    `${city} student part time work`,
  )}`;
  const redditHousing = `https://www.reddit.com/search/?q=${encodeURIComponent(
    `${universityName} housing accommodation`,
  )}`;
  const redditScholarship = `https://www.reddit.com/search/?q=${encodeURIComponent(
    `${universityName} scholarship international student`,
  )}`;
  const facebookPulse = `https://www.google.com/search?q=${encodeURIComponent(
    `site:facebook.com ${universityName} students group ${city}`,
  )}`;

  return [
    {
      label: `Reddit search for ${universityName}`,
      url: redditUniversity,
      type: "Community",
      note: "Public forum search for recent student conversations, reality checks, and lived-experience threads.",
      lastVerifiedAt: snapshotDate,
    },
    {
      label: `Reddit search for ${city} student work`,
      url: redditCity,
      type: "Community",
      note: "Public forum search for city-level housing, part-time work, and adjustment experiences.",
      lastVerifiedAt: snapshotDate,
    },
    {
      label: `Reddit housing threads for ${universityName}`,
      url: redditHousing,
      type: "Community",
      note: "Public forum search for accommodation pressure, rent reality, dorm experience, and commute complaints.",
      lastVerifiedAt: snapshotDate,
    },
    {
      label: `Reddit scholarship threads for ${universityName}`,
      url: redditScholarship,
      type: "Community",
      note: "Public forum search for scholarship outcomes, rejection patterns, and whether students found the funding meaningful in practice.",
      lastVerifiedAt: snapshotDate,
    },
    {
      label: `Public student-group search for ${universityName}`,
      url: facebookPulse,
      type: "Community",
      note: "Google search for public Facebook and student-group discussion trails when you want faster social proof without starting from zero.",
      lastVerifiedAt: snapshotDate,
    },
  ];
}

function normalizeLookupKey(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function getUniversityRankingSnapshot(universityName: string) {
  return (
    rankingSnapshots[universityName] ??
    rankingSnapshots[
      universityName.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    ] ??
    rankingSnapshots[universityName.replace("ö", "Ã¶")]
  );
}

export function getCityRealitySnapshot(city: string) {
  return cityRealitySnapshots[city];
}

export function getCommunitySourceCards(universityName: string, city: string) {
  return fallbackCommunitySources(universityName, city);
}

export function getResolvedUniversityRankingSnapshot(universityName: string) {
  const normalized = normalizeLookupKey(universityName);
  const alias =
    rankingAliases[universityName] ?? rankingAliases[normalized] ?? normalized;

  return (
    rankingSnapshots[universityName] ??
    rankingSnapshots[normalized] ??
    rankingSnapshots[alias]
  );
}

export function getResolvedCityRealitySnapshot(
  city: string,
  destinationName?: string,
) {
  const normalizedCity = normalizeLookupKey(city);
  const cityAlias =
    cityAliases[city] ?? cityAliases[normalizedCity] ?? normalizedCity;
  const scopedKey = destinationName ? `${city}, ${destinationName}` : undefined;
  const normalizedScopedKey = destinationName
    ? `${normalizedCity}, ${destinationName}`
    : undefined;

  return (
    (scopedKey ? cityRealitySnapshots[scopedKey] : undefined) ??
    (normalizedScopedKey ? cityRealitySnapshots[normalizedScopedKey] : undefined) ??
    cityRealitySnapshots[city] ??
    cityRealitySnapshots[normalizedCity] ??
    cityRealitySnapshots[cityAlias]
  );
}
