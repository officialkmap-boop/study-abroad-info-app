import type { StudyTrackSlug } from "@/lib/decision-data";
import type { SourceRecord } from "@/lib/site-data";

export type UniversityTrackOfficialInsight = {
  universityName: string;
  track: StudyTrackSlug;
  title: string;
  summary: string;
  highlights: string[];
  sourceCards: SourceRecord[];
};

const snapshotDate = "April 18, 2026";

const universityTrackOfficialInsights: UniversityTrackOfficialInsight[] = [
  {
    universityName: "Technical University of Munich",
    track: "engineering",
    title: "Official engineering program signal",
    summary:
      "TUM's engineering case is stronger than a generic rankings story. Its School of Engineering and Design shows real depth across disciplines, which matters for students who want options inside one serious technical environment.",
    highlights: [
      "TUM says its engineering school offers more than 40 degree programs across architecture and engineering, which signals unusual breadth for international applicants.",
      "The engineering ecosystem spans areas like aerospace, automotive, environmental, and civil-related pathways, so students can stay inside one strong technical umbrella without starting from scratch elsewhere.",
      "The school also highlights joint and international collaboration routes, which matters for students who care about long-term academic and industry signal beyond Germany alone.",
    ],
    sourceCards: [
      {
        label: "Degree Programs - TUM School of Engineering and Design",
        url: "https://www.ed.tum.de/en/ed/studies/degree-programs/",
        type: "Official",
        note: "Official engineering-school overview showing the scale and spread of TUM engineering programs.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "York University",
    track: "mba",
    title: "Official MBA program signal",
    summary:
      "York becomes much more compelling for MBA applicants once the decision shifts from the university brand to Schulich's actual MBA structure. The official program page frames it as a flexible, specialization-heavy business route with clear outcome language.",
    highlights: [
      "Schulich's MBA offers multiple formats, including full-time, part-time, accelerated, and evening or weekend study, which matters for applicants balancing work experience and location strategy.",
      "The program highlights more than 15 specialization areas, so this is not just a generic MBA label but a route students can tune toward finance, analytics, consulting, or operations goals.",
      "Schulich also emphasizes experiential consulting work and strong post-graduation hiring outcomes, which is exactly the kind of ROI signal MBA applicants and families usually care about most.",
    ],
    sourceCards: [
      {
        label: "MBA - Schulich School of Business",
        url: "https://schulich.yorku.ca/programs/mba/",
        type: "Official",
        note: "Official Schulich MBA page for format flexibility, specializations, and career-oriented positioning.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "York University",
    track: "business",
    title: "Official undergraduate business signal",
    summary:
      "York becomes much more relevant for undergraduate business applicants once the focus shifts from the university brand to Schulich's actual BBA. The official page shows a four-year business route with strong specialisation depth, global options, and visible early-career outcomes.",
    highlights: [
      "Schulich's Honours BBA builds a broad management foundation first and then lets students specialise from Year 3 across areas like accounting, analytics, economics, finance, marketing, and operations.",
      "The school highlights a global orientation with partner-school study opportunities, which matters for students who want a BBA that feels internationally mobile rather than locally boxed in.",
      "Its own reporting also points to strong early-career outcomes, including high graduate employment within six months, which helps families judge the degree as more than just a name-brand undergrad option.",
    ],
    sourceCards: [
      {
        label: "Bachelor of Business Administration - Schulich School of Business",
        url: "https://schulich.yorku.ca/programs/bba/",
        type: "Official",
        note: "Official Schulich BBA page for structure, specialisations, and undergraduate career outcomes.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Mannheim",
    track: "business",
    title: "Official business program signal",
    summary:
      "Mannheim becomes much more than a cheap Germany option once you read the business-school side properly. Its business track is strong at both undergraduate and master's level, and the official bachelor's page makes the international, structured, high-trust nature of the route much easier to see.",
    highlights: [
      "The bachelor's program combines a broad business and economics foundation with a mandatory semester abroad, which gives BBA-style applicants a clearer international business path than many public options in Europe.",
      "Mannheim also keeps its business story unusually structured and internationally oriented, with English-taught modules, strong partner-school access, and direct links to business employers.",
      "Its triple-accredited business-school positioning still matters here, because it shows the undergraduate route sits inside a business school with unusually strong international credibility.",
    ],
    sourceCards: [
      {
        label: "Bachelor's Program in Business Administration - University of Mannheim",
        url: "https://www.uni-mannheim.de/en/academics/before-your-studies/programs/bsc-business-administration/",
        type: "Official",
        note: "Official Mannheim undergraduate business page for international orientation, degree structure, and semester-abroad expectations.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "Mannheim Master in Management",
        url: "https://www.uni-mannheim.de/en/academics/before-your-studies/programs/mannheim-master-in-management/",
        type: "Official",
        note: "Official Mannheim master's business page showing that the same business school stays strong beyond undergraduate study.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Sheffield",
    track: "engineering",
    title: "Official engineering faculty signal",
    summary:
      "Sheffield's engineering value is not just about being a respected UK name. Its faculty-level postgraduate engineering setup shows real subject breadth and a more applied, facilities-backed engineering environment.",
    highlights: [
      "The faculty publishes a large spread of postgraduate engineering routes, including aerospace, biomedical, chemical, civil, electronic, materials, mechanical, and closely related technical areas.",
      "Its official engineering pages emphasize practical and applied learning rather than only theory, which helps students judge whether the degree matches their career style.",
      "The engineering faculty also signals access to serious facilities and research infrastructure, which matters when students are comparing a balanced option against flashier UK brands.",
    ],
    sourceCards: [
      {
        label: "Postgraduate - Faculty of Engineering, University of Sheffield",
        url: "https://sheffield.ac.uk/engineering/study/postgraduate",
        type: "Official",
        note: "Official Sheffield engineering overview for postgraduate subject breadth and faculty setup.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Waterloo",
    track: "computer-science",
    title: "Official computer science program signal",
    summary:
      "Waterloo's CS case is much stronger than a general Canada ranking story. The official MMath page shows a research-heavy route with unusual academic reputation and a culture that clearly points toward advanced computing careers.",
    highlights: [
      "Waterloo presents its MMath in Computer Science as a route for both research ambition and high-end technical careers, which helps it stand out from more generic taught master's options.",
      "The Cheriton School's reputation and research environment are part of the official story, not just third-party rankings chatter.",
      "The program also signals publication, lab exposure, and student ownership of intellectual property, which makes the route especially attractive for students who want deeper technical work rather than a surface-level degree brand.",
    ],
    sourceCards: [
      {
        label: "Computer Science - Master of Math (MMath) - University of Waterloo",
        url: "https://uwaterloo.ca/future-graduate-students/programs/by-faculty/math/computer-science-master-math-mmath",
        type: "Official",
        note: "Official Waterloo CS master's page for program reputation, research structure, and outcome signal.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Glasgow",
    track: "science-health",
    title: "Official public health program signal",
    summary:
      "Glasgow's public health value is much more concrete than a broad health ranking label. The official MPH page frames it as a practical, multidisciplinary route built for real public-health work rather than only classroom theory.",
    highlights: [
      "The MPH is taught through multidisciplinary public-health perspectives, which matters for students who want a program that connects epidemiology, health promotion, policy, and data rather than treating them separately.",
      "Glasgow also emphasizes practical teaching formats, research-informed delivery, and a strong faculty research environment, which helps the degree feel professionally serious.",
      "Its public-health positioning makes Glasgow a much stronger health-related shortlist item than families would see from the university name alone.",
    ],
    sourceCards: [
      {
        label: "Public Health [MPH/PgDip/PgCert] - University of Glasgow",
        url: "https://www.gla.ac.uk/postgraduate/taught/publichealth/",
        type: "Official",
        note: "Official Glasgow MPH page for program design, multidisciplinary health value, and practical orientation.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Memorial University of Newfoundland",
    track: "business",
    title: "Official undergraduate business signal",
    summary:
      "Memorial's business story is much more credible than a low-cost Canada label on its own. The official B.Comm page shows a flexible undergraduate route with real professional-development structure, study-abroad options, and delivery modes that suit students who need practicality as much as brand.",
    highlights: [
      "Memorial's B.Comm is built around a common first year and then lets students move into business with more clarity, which is useful for undergraduates who are still refining their direction.",
      "The program is available through on-campus, online, and hybrid study options, which gives the university a flexibility story many value-tier business routes do not have.",
      "Its official undergraduate structure also highlights professional development, experiential learning, and study-abroad opportunities, making the degree feel more complete than a simple low-fee business option.",
    ],
    sourceCards: [
      {
        label: "Bachelor of Commerce (B.Comm.) - Memorial University",
        url: "https://www.mun.ca/business/undergraduate/undergraduate-programs/bachelor-of-commerce-bcomm/",
        type: "Official",
        note: "Official Memorial B.Comm page for flexible delivery, common first year, and experiential undergraduate business value.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Memorial University of Newfoundland",
    track: "science-health",
    title: "Official public health program signal",
    summary:
      "Memorial's science-health case becomes much stronger once the MPH page is read directly. The official program is clearly framed as a professional public-health route for students from different backgrounds, not a narrow health degree for only one type of applicant.",
    highlights: [
      "Memorial says its MPH is designed for graduates from various fields who want to work in public health practice, which makes it especially relevant for students entering health from broader science or social-science backgrounds.",
      "The Population and Public Health stream is open to applicants from all disciplines and focuses on core public-health competencies for general public-health practice.",
      "The program can be taken full-time or part-time in the population-health stream, which gives Memorial a practical flexibility edge for students who need a more workable route.",
    ],
    sourceCards: [
      {
        label: "Master of Public Health - Memorial University",
        url: "https://www.mun.ca/medicine/phahs/programs/master-of-public-health/",
        type: "Official",
        note: "Official Memorial MPH page for cross-disciplinary entry, stream structure, and general public-health practice focus.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Monash University",
    track: "business",
    title: "Official undergraduate business signal",
    summary:
      "Monash is not only a premium Australian name for postgraduate study. Its Bachelor of Business gives undergraduate applicants a broad, flexible route with majors, double-degree options, and a clearer real-world business framing than many families first assume.",
    highlights: [
      "Monash frames the Bachelor of Business as a practical, real-world business degree rather than a narrow theory-first course, which is important for BBA-minded students and families.",
      "Students can tailor the degree through majors in areas like accounting, banking and finance, business analytics, management, international business, and marketing.",
      "The course also connects naturally into double degrees, which makes it a strong choice for students who want to combine business with IT, media, banking and finance, or other professional areas.",
    ],
    sourceCards: [
      {
        label: "Bachelor of Business - Monash University",
        url: "https://www.monash.edu/study/courses/find-a-course/business-b2000",
        type: "Official",
        note: "Official Monash undergraduate business page for practical delivery, majors, and double-degree flexibility.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Monash University",
    track: "science-health",
    title: "Official public health program signal",
    summary:
      "Monash's health value becomes much clearer when you look at a real program like the Master of Public Health. The official course page positions it as a recognized, industry-respected route with meaningful specialization options.",
    highlights: [
      "Monash describes the Master of Public Health as a strong industry-regarded program taught by public health and global health experts, which helps the degree feel more outcome-oriented than generic health branding.",
      "The program includes specializations such as epidemiology, health policy, and global health, so students can shape the route around the part of health systems they actually want to work in.",
      "Monash also highlights flexible and experiential learning elements, which matters for students who want a health degree that feels practical rather than only academic.",
    ],
    sourceCards: [
      {
        label: "Master of Public Health - Monash University",
        url: "https://www.monash.edu/study/courses/find-a-course/public-health-m6024",
        type: "Official",
        note: "Official Monash program page for public health delivery, specialization, and industry-facing positioning.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Adelaide",
    track: "business",
    title: "Official undergraduate business signal",
    summary:
      "Adelaide is not only an MBA-style or city-value conversation. Its undergraduate business pages show a broad, industry-informed business route with strong flexibility, practical learning, and a cleaner employability story than many families expect from a quieter Australian option.",
    highlights: [
      "Adelaide's Bachelor of Business is presented as a broad, industry-informed degree with a wide range of majors, which works well for BBA-style students who want flexibility before specializing too narrowly.",
      "The official pages emphasize real-world projects, work placements, and community or industry engagement throughout the degree, which makes the undergraduate route feel more career-facing.",
      "Its business school also highlights strong international accreditation and entrepreneurship positioning, which helps the degree carry more trust than a simple value label would suggest.",
    ],
    sourceCards: [
      {
        label: "Bachelor of Business - Adelaide University",
        url: "https://adelaide.edu.au/study/degrees/bachelor-of-business/",
        type: "Official",
        note: "Official Adelaide undergraduate business page for degree flexibility, majors, and work-integrated learning signals.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "Business - Adelaide Business School",
        url: "https://business.adelaide.edu.au/study/undergraduate/business",
        type: "Official",
        note: "Official Adelaide Business School page for undergraduate business positioning, internships, and industry-ready framing.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Adelaide",
    track: "mba",
    title: "Official MBA program signal",
    summary:
      "Adelaide becomes much more relevant for MBA-minded students when you read the actual international MBA page. The official program is clearly built for early-career or recently graduated applicants who want business depth without needing a long prior-work-history gate.",
    highlights: [
      "Adelaide's International MBA is positioned for recent graduates and early-career professionals, which makes it materially different from the older-work-experience-heavy MBA model many students expect.",
      "The program includes multiple specialization directions, which helps students shape the degree around analytics, finance, marketing, HR, or project management instead of settling for one generic business label.",
      "Its on-campus structure, mentorship elements, and real-world case-study framing make the degree feel more international-career-oriented than purely academic.",
    ],
    sourceCards: [
      {
        label: "International Master of Business Administration - Adelaide University",
        url: "https://adelaide.edu.au/study/degrees/international-master-of-business-administration/",
        type: "Official",
        note: "Official Adelaide IMBA page for format, target audience, and specialization design.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Adelaide",
    track: "science-health",
    title: "Official public health program signal",
    summary:
      "Adelaide's science-health value is much easier to trust when the MPH page is read directly. The official program presents a clear two-year route built around population health, policy, and practical pathways rather than a vague health-studies label.",
    highlights: [
      "The official MPH overview highlights core public-health areas like epidemiology, biostatistics, health promotion, communicable diseases, and global public health, which gives the degree real subject depth.",
      "Adelaide also offers research and professional-placement pathways, so students can shape the program toward practice or deeper academic work instead of following one rigid model.",
      "The program is framed around making a real impact on community and population health, which gives the degree a strong policy-and-practice identity for families comparing health-adjacent options.",
    ],
    sourceCards: [
      {
        label: "Master of Public Health - Adelaide University",
        url: "https://adelaide.edu.au/study/degrees/master-of-public-health/",
        type: "Official",
        note: "Official Adelaide MPH page for two-year structure, public-health core, and placement or research pathways.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Arizona State University",
    track: "computer-science",
    title: "Official computer science program signal",
    summary:
      "ASU's computer science case is stronger than its broad public-university brand. The official MS page shows a research-driven route with clear advanced-topic coverage and a direct STEM-OPT advantage for international students.",
    highlights: [
      "ASU distinguishes the research-focused MS in Computer Science from its more practice-oriented MCS path, which helps students choose based on whether they want deeper technical study or a faster applied route.",
      "The program explicitly covers advanced areas like AI, cybersecurity, big data, and other high-demand topics, which is useful for students evaluating relevance instead of just reputation.",
      "ASU also flags STEM-OPT eligibility, which matters a lot for international students who care about extending U.S. work exposure after graduation.",
    ],
    sourceCards: [
      {
        label: "Computer Science, MS - ASU Degrees",
        url: "https://degrees.apps.asu.edu/masters-phd/major/ASU00/ESCOMSCMS/computer-science-ms",
        type: "Official",
        note: "Official ASU degree page for the research-focused CS master's, topic areas, and STEM-OPT signal.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Korea University",
    track: "mba",
    title: "Official MBA program signal",
    summary:
      "Korea University's MBA story becomes much more compelling once you shift from general university prestige to the Global MBA itself. The official program is an intensive English-taught route built quite deliberately for international business applicants.",
    highlights: [
      "Korea University's Global MBA is fully taught in English, which matters for students who want a serious Seoul-based MBA without relying on Korean from the first day of study.",
      "The one-year intensive format makes it especially relevant for applicants who want a faster MBA timeline than the traditional two-year route.",
      "The program also emphasizes consulting workshops, exchange or dual-degree possibilities, and career-development support, which makes the degree feel more outcome-oriented than just brand-led.",
    ],
    sourceCards: [
      {
        label: "Global MBA - Korea University Business School",
        url: "https://biz.korea.ac.kr/eng/mba/globalMBA/features.html",
        type: "Official",
        note: "Official Korea University Global MBA page for English delivery, intensive format, and career-oriented program features.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "KTH Royal Institute of Technology",
    track: "computer-science",
    title: "Official computer science program signal",
    summary:
      "KTH is especially strong for computer science once the actual master's structure is visible. The official program page shows a broad core plus real specialization depth, which is exactly what many CS applicants are looking for in Sweden.",
    highlights: [
      "KTH frames the MSc in Computer Science as a broad advanced program, which helps students avoid overcommitting too early while still entering a serious technical environment.",
      "The program lists multiple specialization routes, including data science, software technology, theoretical computer science, cognitive systems, and interactive graphics.",
      "KTH also ties the program to both research and industry outcomes, with visible employer relevance and a final project that can happen in academic or industrial settings.",
    ],
    sourceCards: [
      {
        label: "MSc Computer Science - KTH",
        url: "https://www.kth.se/en/studies/master/computer-science/msc-computer-science-1.419974",
        type: "Official",
        note: "Official KTH computer science master's page for specialization structure and career relevance.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Lund University",
    track: "science-health",
    title: "Official public health program signal",
    summary:
      "Lund's public health value is easy to miss if you only think of it as a broad Swedish university. The official master's page presents a truly international public-health route with a strong global classroom and clear career relevance.",
    highlights: [
      "Lund's Public Health master's is taught in English over two years, which makes it directly usable for international students comparing serious European public-health options.",
      "The program emphasizes a global and multidisciplinary classroom, which matters because public health outcomes often depend on working across systems, not only inside one technical discipline.",
      "Its official career framing points toward work in government, NGOs, and international health institutions, which gives the degree a more concrete professional shape for students and families.",
    ],
    sourceCards: [
      {
        label: "Public Health - Master's Programme - Lund University",
        url: "https://www.lunduniversity.lu.se/study/public-health-masters-programme-VAPHE",
        type: "Official",
        note: "Official Lund public-health program page for international delivery, structure, and career direction.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Tokyo",
    track: "engineering",
    title: "Official engineering school signal",
    summary:
      "The University of Tokyo is not just a general prestige name for engineers. Its Graduate School of Engineering shows unusual scale, international presence, and interdisciplinary reach, which is what actually makes the engineering path stand out.",
    highlights: [
      "UTokyo's Graduate School of Engineering spans 18 departments, which signals a level of breadth and research depth that few universities in the region can match.",
      "The school also reports a substantial international population, which helps students judge it as a real global engineering environment rather than a purely domestic Japanese institution.",
      "Its official narrative ties engineering to major societal and environmental problems, which gives the program family and career relevance beyond pure technical status.",
    ],
    sourceCards: [
      {
        label: "Graduate School of Engineering - The University of Tokyo",
        url: "https://www.u-tokyo.ac.jp/en/academics/grad_engineering.html",
        type: "Official",
        note: "Official UTokyo engineering-school page for scale, international character, and interdisciplinary engineering signal.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Osaka University",
    track: "engineering",
    title: "Official engineering admissions signal",
    summary:
      "Osaka's engineering strength becomes more credible when the international engineering admissions path is read directly. The official faculty pages show a structured route for global applicants instead of leaving them to decode the whole university alone.",
    highlights: [
      "Osaka Engineering publishes a dedicated international admissions guide, which signals that the faculty is used to handling overseas applicants in a more organized way than many universities.",
      "The process usually requires early contact or approval from a prospective academic advisor, which is an important fit check for students thinking about research-led engineering study.",
      "The engineering faculty also ties admissions support to tuition-waiver and assistance systems, which helps explain why Osaka can be practical as well as prestigious.",
    ],
    sourceCards: [
      {
        label: "International Students Admissions - Osaka University Engineering",
        url: "https://www.eng.osaka-u.ac.jp/en/entrance/f_admissions/",
        type: "Official",
        note: "Official Osaka Engineering admissions page for international application structure and faculty support.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Shanghai Jiao Tong University",
    track: "engineering",
    title: "Official engineering cluster signal",
    summary:
      "SJTU is not just a top China brand for engineering. Its official engineering cluster page shows a purpose-built international-facing structure that helps students judge whether the engineering path is actually navigable from abroad.",
    highlights: [
      "SJTU's engineering cluster is taught in English and spans several engineering directions, which makes it much easier for international students to understand where they would begin.",
      "The structure lets students start from a broad engineering platform before moving into a more specialized school path, which can reduce early-lock risk for applicants still refining their direction.",
      "The page also makes it clear that language development and scholarship routes are part of the international engineering experience, not separate afterthoughts.",
    ],
    sourceCards: [
      {
        label: "Engineering Cluster Program in English - SJTU",
        url: "https://global.sjtu.edu.cn/en/study-sjtu/prospective/degree-programs/278",
        type: "Official",
        note: "Official SJTU engineering cluster page for English delivery, structure, and international-facing pathway design.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Tsinghua University",
    track: "computer-science",
    title: "Official computing program signal",
    summary:
      "Tsinghua's computing strength becomes much easier to trust when you read the department-level international admissions material. The official pages show a deep computing ecosystem with serious research connections and visible routes for global applicants.",
    highlights: [
      "Tsinghua's international graduate admissions pages explicitly list advanced computing pathways in the Department of Computer Science and Technology, which helps students see a direct route rather than a vague university-level promise.",
      "The department's official profile emphasizes broad computing coverage, from high-performance systems to networking and human-computer interaction, which makes the program feel more complete than a narrow niche offering.",
      "The program also reflects the kind of faculty and industry linkage that students expect from a top-tier technical university, including visible ties to major global technology companies.",
    ],
    sourceCards: [
      {
        label: "Department of Computer Science and Technology - THU Graduate Admissions",
        url: "https://yz.tsinghua.edu.cn/en/info/1014/1154.htm",
        type: "Official",
        note: "Official Tsinghua international graduate admissions page for computing-related programs and department context.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "RWTH Aachen University",
    track: "engineering",
    title: "Official engineering program signal",
    summary:
      "RWTH's engineering value becomes much easier to defend when the actual international master's portfolio is visible. The official program list shows a technical environment built around applied engineering routes rather than a vague reputation story.",
    highlights: [
      "RWTH's international engineering portfolio includes focused master's routes in areas like battery systems, robotic systems, smart production, resilient civil engineering, and several mechanical-engineering-adjacent pathways.",
      "The official page emphasizes that these degrees are interdisciplinary and application oriented, which is exactly the kind of signal engineering families look for when comparing cost against outcome potential.",
      "RWTH also pairs the engineering programs with a structured admissions and support path through RWTHonline and academy services, which makes the international route feel more navigable than a brand-only shortlist entry.",
    ],
    sourceCards: [
      {
        label: "Master's Degree Programs - RWTH International Academy",
        url: "https://www.academy.rwth-aachen.de/en/programs/masters-degree-programs",
        type: "Official",
        note: "Official RWTH engineering-program portfolio showing the spread of international master's routes and their applied orientation.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Alberta",
    track: "business",
    title: "Official undergraduate business signal",
    summary:
      "Alberta's business value is not limited to the MBA. Its official Bachelor of Commerce page shows a broad, major-rich undergraduate route with co-op, honours, and strong early professional development options.",
    highlights: [
      "Alberta's BCom is a four-year undergraduate path with 12 majors, which makes it much more flexible for BBA-style applicants who are still refining their direction.",
      "The school also offers co-op, honours, bilingual, and after-degree options around the same business core, which signals a surprisingly wide business ecosystem.",
      "Its official messaging leans on choice, leadership development, and international opportunities, helping the undergrad route feel serious rather than generic.",
    ],
    sourceCards: [
      {
        label: "Bachelor of Commerce (BCom) - Alberta School of Business",
        url: "https://www.ualberta.ca/en/business/programs/bachelor-of-commerce/index.html",
        type: "Official",
        note: "Official Alberta BCom page for undergraduate structure, majors, and co-op or honours options.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Alberta",
    track: "mba",
    title: "Official MBA program signal",
    summary:
      "Alberta becomes much stronger for MBA applicants once the decision shifts from general Canada branding to the actual full-time MBA structure. The official page frames it as a fast one-year route built around ROI, coaching, and rapid re-entry into the market.",
    highlights: [
      "The Alberta MBA is positioned as a 12-month program, which matters for families balancing tuition cost against time out of the workforce.",
      "The school highlights career coaching from day one and reports strong short-term employment outcomes, which gives the MBA a clearer return-on-investment story than a generic business master's.",
      "Its official case also leans on lower living and tuition pressure than some other top-tier Canadian MBA cities, which is a practical advantage for budget-conscious applicants.",
    ],
    sourceCards: [
      {
        label: "Full Time MBA - Alberta School of Business",
        url: "https://www.ualberta.ca/en/business/programs/mba/full-time/index.html",
        type: "Official",
        note: "Official Alberta MBA page for one-year structure, coaching model, and ROI framing.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Birmingham",
    track: "business",
    title: "Official undergraduate business signal",
    summary:
      "Birmingham should not only surface for MBA-minded users. Its Business Management BSc gives undergraduate applicants a clear UK business route with strong brand visibility, straightforward duration, and a more usable business-school entry point than many families realise.",
    highlights: [
      "The official page presents Business Management as a three-year in-person BSc, which keeps the degree structure easy to understand for families comparing UK options.",
      "Birmingham's business-school brand still matters at undergraduate level, because it gives students a credible business environment without forcing them into postgraduate cost logic.",
      "The program is framed around giving students the tools, knowledge, and confidence to thrive in modern business, which makes it a more rounded BBA/BSc-style route than a narrow management course label suggests.",
    ],
    sourceCards: [
      {
        label: "Business Management BSc - University of Birmingham",
        url: "https://www.birmingham.ac.uk/study/undergraduate/subjects/business-and-management-courses/business-management-bsc",
        type: "Official",
        note: "Official Birmingham undergraduate business page for degree structure and business-school positioning.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Birmingham",
    track: "mba",
    title: "Official MBA program signal",
    summary:
      "Birmingham's MBA becomes more convincing when you stop reading it like a broad UK business label. The official program page makes the case around a one-year format, triple-crown accreditation, and a more globally legible business-school signal.",
    highlights: [
      "The official page positions Birmingham as triple-crown accredited, which is one of the clearest trust markers MBA applicants and employers actually notice.",
      "Its MBA is delivered in person over one year, which keeps the cost-and-time trade-off easier to model for international students.",
      "The university's own framing leans on global study and industry-project language, which makes the degree feel more outcome-facing than a lecture-only business route.",
    ],
    sourceCards: [
      {
        label: "Master of Business Administration (Full-time, UK) - University of Birmingham",
        url: "https://www.birmingham.ac.uk/study/postgraduate/subjects/business-and-management-courses/mba",
        type: "Official",
        note: "Official Birmingham MBA page for one-year structure, accreditation, and industry-facing positioning.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Queensland University of Technology",
    track: "computer-science",
    title: "Official computer science program signal",
    summary:
      "QUT's computing story is much stronger than a mid-brand Australian label suggests. The official MIT page shows a practical, specialization-heavy route with real work-integrated learning and explicit computer-science pathways.",
    highlights: [
      "QUT's Master of Information Technology includes a dedicated computer science major inside a broader seven-major structure, which helps students keep flexibility without losing technical depth.",
      "The official program highlights two semesters of work-integrated learning and industry projects, which is exactly the kind of practical signal many international IT students need.",
      "Its career framing reaches beyond generic software roles into AI, security, cloud, and data-linked positions, making the route feel much more employment-aware.",
    ],
    sourceCards: [
      {
        label: "Master of Information Technology - QUT",
        url: "https://www.qut.edu.au/courses/master-of-information-technology",
        type: "Official",
        note: "Official QUT IT master's page for computer science major options, industry learning, and employability positioning.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Illinois Chicago",
    track: "science-health",
    title: "Official public health program signal",
    summary:
      "UIC becomes much more serious for health-focused applicants when the School of Public Health is read directly. The official MPH page shows a practical, city-embedded program with multiple concentrations and a strong equity-driven public-health identity.",
    highlights: [
      "UIC's MPH portfolio spans several concentrations, including epidemiology, community health, health policy, maternal and child health, and public health informatics, which gives students real specialization room.",
      "The program is built around applied practice experiences with city agencies, community organizations, and global health settings, making it feel much more field-connected than a generic public-health degree.",
      "Its official language puts health equity and social justice at the center, which helps students judge whether the school's public-health culture matches their goals.",
    ],
    sourceCards: [
      {
        label: "Master of Public Health (MPH) Degrees - UIC School of Public Health",
        url: "https://publichealth.uic.edu/academics/public-health-degrees/master-public-health/",
        type: "Official",
        note: "Official UIC MPH page for concentration breadth, applied practice, and public-health mission.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Linköping University",
    track: "computer-science",
    title: "Official computer science program signal",
    summary:
      "Linköping's CS value is far stronger than a quiet Swedish brand might suggest. The official master's page shows a technically serious program with multiple specializations, deep theory, and a strong link to Northern Europe's computing ecosystem.",
    highlights: [
      "The program includes four specializations: AI and machine learning, visualization and graphics, networks and security, and programming and software methods.",
      "The official curriculum balances theoretical computer science with practical labs, projects, and the option to complete the final thesis with a company or as a research project.",
      "Linköping also frames itself as one of Northern Europe's important computer science centres, with a science park next to campus that many alumni move into after graduation.",
    ],
    sourceCards: [
      {
        label: "Computer Science, Master's Programme - Linköping University",
        url: "https://liu.se/en/education/program/6mics",
        type: "Official",
        note: "Official Linköping CS master's page for specializations, practical structure, and industry ecosystem signal.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Kyoto University",
    track: "engineering",
    title: "Official engineering admissions signal",
    summary:
      "Kyoto's engineering path becomes more trustworthy once the faculty's international admissions structure is visible. The official page shows a large, internationally active engineering school that has built explicit routes for overseas applicants instead of leaving them to decode the process alone.",
    highlights: [
      "Kyoto Engineering reports roughly 600 international students across its faculty and graduate school, which helps signal that this is a genuine global engineering environment.",
      "The faculty publishes dedicated international applicant routes for both undergraduate and graduate engineering study, including master's and doctoral entrance examinations.",
      "Its admissions structure also connects applicants to specific international engineering courses and official guidebooks, which makes the route feel more organized and transparent.",
    ],
    sourceCards: [
      {
        label: "International Applicants - Kyoto University Engineering",
        url: "https://www.t.kyoto-u.ac.jp/en/admissions/international",
        type: "Official",
        note: "Official Kyoto Engineering admissions page for international routes, graduate entry points, and global-student scale.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Linköping University",
    track: "computer-science",
    title: "Official computer science program signal",
    summary:
      "Linköping's CS value is far stronger than a quiet Swedish brand might suggest. The official master's page shows a technically serious program with multiple specializations, deep theory, and a strong link to Northern Europe's computing ecosystem.",
    highlights: [
      "The program includes four specializations: AI and machine learning, visualization and graphics, networks and security, and programming and software methods.",
      "The official curriculum balances theoretical computer science with practical labs, projects, and the option to complete the final thesis with a company or as a research project.",
      "Linköping also frames itself as one of Northern Europe's important computer science centres, with a science park next to campus that many alumni move into after graduation.",
    ],
    sourceCards: [
      {
        label: "Computer Science, Master's Programme - Linköping University",
        url: "https://liu.se/en/education/program/6mics",
        type: "Official",
        note: "Official Linköping CS master's page for specializations, practical structure, and industry ecosystem signal.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Texas at Arlington",
    track: "science-health",
    title: "Official public health program signal",
    summary:
      "UT Arlington's health value becomes much more convincing when the MPH page is read directly. The official program is clearly designed for working professionals and applied public-health practice, which gives it a much more usable story than a generic U.S. master's label.",
    highlights: [
      "UTA's MPH is positioned as a student-centered, practice-focused route for working professionals, with evening-heavy scheduling and many hybrid-format courses.",
      "The program stresses applied skills and community-based projects rather than classroom theory alone, which makes it a strong fit for students who want practical public-health training.",
      "Its official concentrations in Urban Health and Epidemiology give the degree sharper professional direction than many broad health master's routes.",
    ],
    sourceCards: [
      {
        label: "Master of Public Health - UT Arlington",
        url: "https://www.uta.edu/academics/schools-colleges/conhi/academics/grad-programs/master-public-health",
        type: "Official",
        note: "Official UTA MPH page for evening or hybrid accessibility, applied public-health skills, and concentration structure.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Link\u00f6ping University",
    track: "computer-science",
    title: "Official computer science program signal",
    summary:
      "Link\u00f6ping's CS value is far stronger than a quiet Swedish brand might suggest. The official master's page shows a technically serious program with multiple specializations, deep theory, and a strong link to Northern Europe's computing ecosystem.",
    highlights: [
      "The program includes four specializations: AI and machine learning, visualization and graphics, networks and security, and programming and software methods.",
      "The official curriculum balances theoretical computer science with practical labs, projects, and the option to complete the final thesis with a company or as a research project.",
      "Link\u00f6ping also frames itself as one of Northern Europe's important computer science centres, with a science park next to campus that many alumni move into after graduation.",
    ],
    sourceCards: [
      {
        label: "Computer Science, Master's Programme - Link\u00f6ping University",
        url: "https://liu.se/en/education/program/6mics",
        type: "Official",
        note: "Official Link\u00f6ping CS master's page for specializations, practical structure, and industry ecosystem signal.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Texas at Arlington",
    track: "computer-science",
    title: "Official computer science program signal",
    summary:
      "UT Arlington looks far more credible for CS once the actual master's structure is visible. The official page presents a STEM-designated degree with multiple technical tracks and a noticeably hands-on, employment-oriented framing.",
    highlights: [
      "UTA's MS in Computer Science is explicitly marked as a STEM program, which matters for international students thinking about post-study work exposure in the U.S.",
      "The degree offers tracks in areas like AI, data analytics, cybersecurity, software engineering, theory and algorithms, and networking, which gives students meaningful specialization depth.",
      "Its official framing combines theoretical foundations with hands-on skills and real-life applications such as image processing, text mining, speech recognition, and health informatics.",
    ],
    sourceCards: [
      {
        label: "Master of Science in Computer Science - UT Arlington",
        url: "https://www.uta.edu/academics/programs/computer-science-ms",
        type: "Official",
        note: "Official UTA CS master's page for STEM status, technical tracks, and applied-skill positioning.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Xiamen University",
    track: "business",
    title: "Official undergraduate business signal",
    summary:
      "Xiamen's business value is easier to understand once the management-school undergraduate portfolio is visible. The official school pages show that business is not a side offering here but a broad undergraduate lane with multiple business-facing majors inside a long-established management school.",
    highlights: [
      "The School of Management presents a broad and balanced undergraduate portfolio that includes business administration, human resources management, financial management, tourism administration, and e-commerce.",
      "Its official business-school profile also stresses a long management tradition and large-scale discipline depth, which helps students treat Xiamen as a serious business option rather than only a scholarship-friendly China pick.",
      "The undergraduate structure gives applicants several business-facing entry points, which is useful for students who want flexibility beyond one generic business degree title.",
    ],
    sourceCards: [
      {
        label: "Undergraduate Programmes - School of Management, Xiamen University",
        url: "https://sm.xmu.edu.cn/en/sjdh/Programs/Undergraduate.htm",
        type: "Official",
        note: "Official Xiamen management-school undergraduate page for business-related majors and portfolio breadth.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "About XMUSM - School of Management, Xiamen University",
        url: "https://sm.xmu.edu.cn/en/about/about_xmusm.htm",
        type: "Official",
        note: "Official Xiamen management-school overview for business-school depth and undergraduate program scale.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Technical University of Berlin",
    track: "engineering",
    title: "Official engineering program signal",
    summary:
      "TU Berlin's engineering case becomes much easier to trust once you look past the generic Germany-public-university story. Its official study pages show unusually broad engineering coverage plus international English-taught options that make the route more navigable for ambitious technical applicants.",
    highlights: [
      "TU Berlin says it offers more than 150 study programs and is the only university in the capital region offering engineering subjects, which gives the school unusual breadth inside one urban technical environment.",
      "Its official engineering master's pages show internationally oriented options like Global Production Engineering and process, energy, and environmental systems engineering rather than only narrowly domestic study routes.",
      "The combination of Berlin location, engineering depth, and visible English-taught technical pathways makes TU Berlin a stronger engineering shortlist option than a pure cost-based reading would suggest.",
    ],
    sourceCards: [
      {
        label: "Study Programs - TU Berlin",
        url: "https://www.tu.berlin/en/studying/study-programs/",
        type: "Official",
        note: "Official TU Berlin study-program overview showing the scale of the university and the breadth of engineering access.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "Global Production Engineering M.Sc. - TU Berlin",
        url: "https://www.tu.berlin/en/studying/study-programs/all-programs-offered/study-course/global-production-engineering-m-sc",
        type: "Official",
        note: "Official TU Berlin engineering master's page for international delivery, engineering-management mix, and technical facilities.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Deakin University",
    track: "computer-science",
    title: "Official undergraduate computer science signal",
    summary:
      "Deakin's CS value becomes much more concrete once the undergraduate course page is read directly. The official Bachelor of Computer Science page shows a practical, accredited route with employability language, work placement, and clear specialisation space.",
    highlights: [
      "Deakin's Bachelor of Computer Science is positioned around practical software and computing problem-solving rather than abstract branding, which is a strong fit for UG-focused families.",
      "The official course includes work placement, hands-on learning, and professional accreditation through the Australian Computer Society, which gives the degree a more globally legible outcome story.",
      "Its curriculum points students toward AI, robotics, intelligent systems, telecommunications, and software development, making it broader and more current than a generic low-cost CS option.",
    ],
    sourceCards: [
      {
        label: "Bachelor of Computer Science - Deakin University",
        url: "https://www.deakin.edu.au/course/bachelor-computer-science",
        type: "Official",
        note: "Official Deakin undergraduate CS page for work placement, accreditation, and hands-on curriculum structure.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "University of Seoul",
    track: "computer-science",
    title: "Official undergraduate computer science signal",
    summary:
      "The University of Seoul becomes much more compelling for value-seeking CS applicants when the department page is read directly. The official materials show a proper computer science and engineering route inside an engineering college, not a lightweight add-on program.",
    highlights: [
      "The university's English academic pages place Computer Science and Engineering clearly inside the engineering college, which helps students understand it as a serious technical path rather than a generic computing major.",
      "The department description covers algorithms, computer architecture, databases, networks, distributed systems, artificial intelligence, and software engineering, which signals a broad core curriculum.",
      "Its framing around advanced computing systems and applied problem-solving gives the program a more credible value-tier tech profile for students comparing Korea beyond the biggest brand names.",
    ],
    sourceCards: [
      {
        label: "Engineering - University of Seoul",
        url: "https://isus.uos.ac.kr/eng/web/contents/UOS_Academics_01_03",
        type: "Official",
        note: "Official University of Seoul engineering-college page showing the engineering structure and computing pathways.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "Department of Computer Science and Engineering - University of Seoul",
        url: "https://www.uos.ac.kr/eng/web/contents/UOS_Academics_01_03_06",
        type: "Official",
        note: "Official University of Seoul CS and Engineering page for curriculum scope and undergraduate technical focus.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  {
    universityName: "Hokkaido University",
    track: "engineering",
    title: "Official engineering program signal",
    summary:
      "Hokkaido's engineering value becomes much clearer once the engineering school pages are read directly. The official material shows a large engineering ecosystem, visible international-student presence, and an English-delivered route that makes the university more accessible than many families first assume.",
    highlights: [
      "Hokkaido's School and Graduate School of Engineering publish a wide engineering spread, from applied physics and materials to mechanical, space, civil, and environmental fields, which gives students real technical breadth.",
      "The university also highlights a dedicated English Engineering Education Program, one of the few Japanese engineering routes explicitly designed around English-medium international study.",
      "Its official figures show engineering is one of the university's largest schools with substantial undergraduate and graduate enrolment, helping the institution feel like a true engineering ecosystem rather than a niche option.",
    ],
    sourceCards: [
      {
        label: "Graduate School/Faculty/School of Engineering - Hokkaido University",
        url: "https://www.global.hokudai.ac.jp/research-education/engineering",
        type: "Official",
        note: "Official Hokkaido engineering overview for program breadth and school-level academic positioning.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "English Engineering Education Program (e3) - Hokkaido University",
        url: "https://www.global.hokudai.ac.jp/admissions/engineering-education-program",
        type: "Official",
        note: "Official Hokkaido e3 page for English-medium international engineering access.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
];

export function getUniversityTrackOfficialInsight(
  universityName: string,
  track: StudyTrackSlug,
) {
  return universityTrackOfficialInsights.find(
    (item) => item.universityName === universityName && item.track === track,
  );
}
