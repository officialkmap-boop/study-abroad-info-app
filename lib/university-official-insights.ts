import type { SourceRecord } from "@/lib/site-data";

export type UniversityOfficialInsight = {
  universityName: string;
  title: string;
  summary: string;
  highlights: string[];
  sourceCards: SourceRecord[];
};

const snapshotDate = "April 18, 2026";

const universityOfficialInsights: Record<string, UniversityOfficialInsight> = {
  "Technical University of Munich": {
    universityName: "Technical University of Munich",
    title: "Official TUM fee signal",
    summary:
      "TUM is no longer just a generic Germany-public-university story. International students now need to read semester fees, non-EU tuition rules, and payment timing carefully from TUM itself.",
    highlights: [
      "Semester fees differ by campus, with Munich-area campuses currently listed at EUR 97 per semester.",
      "TUM now points non-EU students to tuition-fee rules introduced from winter semester 2024/25 onward, alongside waiver and scholarship routes.",
      "Payment deadlines and the TUMonline status check matter because the university treats fee completion as part of enrollment readiness.",
    ],
    sourceCards: [
      {
        label: "Study fees and costs - TUM",
        url: "https://www.tum.de/en/studies/fees",
        type: "Official",
        note: "Best official first stop for semester fees, tuition changes, and scholarship links.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "RWTH Aachen University": {
    universityName: "RWTH Aachen University",
    title: "Official RWTH cost-of-study signal",
    summary:
      "RWTH Aachen is one of the clearest German value stories because the university still tells international students to think in terms of semester fees and living costs, not headline tuition.",
    highlights: [
      "RWTH says it does not charge additional tuition fees for international students from non-EU countries in its regular degree programs.",
      "All students still pay semester fees, so the low-tuition story is not the same as zero total cost.",
      "RWTH frames monthly living costs around EUR 850 to 1,200, which helps families model Aachen more realistically than a generic Germany estimate.",
    ],
    sourceCards: [
      {
        label: "Financing Your Studies - RWTH Aachen",
        url: "https://www.rwth-aachen.de/go/id/bqmn/lidx/1",
        type: "Official",
        note: "Best official starting point for tuition, semester fees, and living-cost expectations at RWTH.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Mannheim": {
    universityName: "University of Mannheim",
    title: "Official Mannheim fee signal",
    summary:
      "Mannheim is not a zero-cost Germany story. Its official fee page makes clear that Baden-Württemberg's non-EU tuition rules still matter, even at a university people often shortlist for value.",
    highlights: [
      "The university states that many non-EU international students must pay EUR 1,500 per semester in tuition on top of the semester fee.",
      "Its fee guidance also explains that exemptions depend on specific residence, degree, or education-background categories, so students should not assume they qualify automatically.",
      "Even smaller admin costs like late re-registration fees are published clearly, which helps families read Mannheim as a structured budget decision rather than a vague German bargain.",
    ],
    sourceCards: [
      {
        label: "Tuition Fees for International Students - University of Mannheim",
        url: "https://www.uni-mannheim.de/en/academics/during-your-studies/organizing-your-studies/fees/tuition-fees-for-international-students/",
        type: "Official",
        note: "Official Mannheim page for non-EU tuition, exemptions, and fee-planning logic.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Alberta": {
    universityName: "University of Alberta",
    title: "Official UAlberta tuition model",
    summary:
      "The University of Alberta is easier to budget than many Canadian options because it explains its international tuition model in a structured, predictable way.",
    highlights: [
      "International students are placed into a program-based tuition model with a quoted total for the length of the program.",
      "The university allows annual or semi-annual payment structures, which matters for sponsor planning.",
      "The tuition guarantee usually extends through the standard program length plus one extra year, which reduces fear of sudden fee shocks.",
    ],
    sourceCards: [
      {
        label: "Tuition Model - University of Alberta",
        url: "https://www.ualberta.ca/en/registrar/costs-tuition-fees/undergraduate-tuition/tuition-model.html",
        type: "Official",
        note: "Useful for understanding the program-based tuition promise for international students.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "York University": {
    universityName: "York University",
    title: "Official York tuition structure",
    summary:
      "York is a useful Canadian reality check because its official tuition page makes the international-cost gap hard to ignore and pushes students to look beyond brochure-level affordability.",
    highlights: [
      "York shows international tuition ranges that can move materially by program, so students should not assume one flat annual figure.",
      "Ancillary, books, and other yearly costs still sit outside headline tuition and can add meaningful pressure to the total family budget.",
      "York explicitly separates visa-student pricing from domestic fee status, which matters for applicants building an honest cost model from Bangladesh.",
    ],
    sourceCards: [
      {
        label: "Tuition and Fees - York University",
        url: "https://futurestudents.yorku.ca/financing-your-degree/tuition-fees",
        type: "Official",
        note: "Official York page for international tuition structure and extra yearly cost assumptions.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Memorial University of Newfoundland": {
    universityName: "Memorial University of Newfoundland",
    title: "Official Memorial value signal",
    summary:
      "Memorial stays on value-first Canadian shortlists for a reason. Its official graduate pages lean into lower tuition and funding support, which makes the affordability case much easier to justify than many larger-city alternatives.",
    highlights: [
      "Memorial tells international graduate applicants that tuition for a typical two-year master's can sit at a comparatively low annual level by Canadian standards.",
      "The university also highlights competitive funding packages for research-intensive programs, which makes the net-cost story stronger than tuition alone suggests.",
      "Its international graduate messaging ties affordability to both lower tuition and a lower-cost local living environment, which is exactly why this kind of option matters to Bangladesh-first shortlists.",
    ],
    sourceCards: [
      {
        label: "International students - Memorial University",
        url: "https://www.mun.ca/become/graduate/international-students/",
        type: "Official",
        note: "Official Memorial graduate page for international tuition positioning, funding, and value framing.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Birmingham": {
    universityName: "University of Birmingham",
    title: "Official Birmingham fee and funding signal",
    summary:
      "Birmingham gives a cleaner UK cost story than many students expect because it surfaces fee structure and scholarship support on one official track.",
    highlights: [
      "The university groups international fees by program and level, so the real cost depends heavily on the specific shortlist.",
      "Birmingham says it supports international students with more than GBP 7.5 million in scholarships and bursaries.",
      "Payment can usually be handled in full or by installment plan, which matters when the family is managing cash flow carefully.",
    ],
    sourceCards: [
      {
        label: "International fees - University of Birmingham",
        url: "https://www.birmingham.ac.uk/study/international/fees/",
        type: "Official",
        note: "Official fee and funding hub for international applicants.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Sheffield": {
    universityName: "University of Sheffield",
    title: "Official Sheffield funding and planning signal",
    summary:
      "Sheffield makes a stronger balanced-UK case because the university puts fees, scholarships, and budgeting tools into one official lane instead of making families chase them separately.",
    highlights: [
      "Sheffield pushes students toward course-level fee lookup rather than pretending every international degree carries the same price.",
      "The university places scholarships and funding advice directly beside tuition guidance, which helps students think in net-cost terms instead of only sticker price.",
      "Its own funding hub also nudges students to plan living costs early, which is exactly where many UK shortlists become unrealistic.",
    ],
    sourceCards: [
      {
        label: "Fees and funding - University of Sheffield",
        url: "https://sheffield.ac.uk/international/fees-and-funding",
        type: "Official",
        note: "Official Sheffield hub for international fees, scholarships, and finance planning.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Glasgow": {
    universityName: "University of Glasgow",
    title: "Official Glasgow scholarship signal",
    summary:
      "Glasgow becomes more attractive when the funding picture is read properly. The university signals a broad scholarship ecosystem, which matters for students who want a respected UK option without defaulting to London.",
    highlights: [
      "Glasgow says it commits a large pool of scholarship funding to international students across undergraduate and postgraduate study.",
      "Its scholarships system spans multiple applicant types, which makes Glasgow easier to research as a serious net-cost option rather than only a sticker-price decision.",
      "The university's funding pages also make clear that students should expect to combine scholarship hunting with realistic self-funding plans, not depend on one miracle award.",
    ],
    sourceCards: [
      {
        label: "Scholarships and funding - University of Glasgow",
        url: "https://www.gla.ac.uk/scholarships/",
        type: "Official",
        note: "Official Glasgow scholarship hub for international funding routes and award visibility.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Monash University": {
    universityName: "Monash University",
    title: "Official Monash living-cost signal",
    summary:
      "Monash is a reminder that Australian tuition is only half the story. The university’s own Melbourne living-cost page makes the city budget pressure much more concrete.",
    highlights: [
      "Monash estimates a single international student may need roughly AUD 30,000 to 45,000 per year for living expenses.",
      "The university lists on-campus accommodation in the rough range of AUD 330 to 399 per week.",
      "Transport, groceries, and rent all sit high enough that Melbourne should be treated as a premium-cost city from the beginning.",
    ],
    sourceCards: [
      {
        label: "Cost of living - Monash University",
        url: "https://www.monash.edu/study/why-choose-monash/our-locations/life-in-melbourne/cost-of-living",
        type: "Official",
        note: "Official Monash budgeting page for Melbourne living reality.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Adelaide": {
    universityName: "University of Adelaide",
    title: "Official Adelaide scholarship signal",
    summary:
      "Adelaide is one of the cleaner Australian affordability stories because the university openly frames multiple tuition-reduction scholarships instead of only marketing lifestyle and rankings.",
    highlights: [
      "The university offers a range of international scholarships, with some reducing tuition materially for strong students instead of offering only symbolic support.",
      "Its official scholarship system includes broad automatic-assessment routes, which lowers the friction for students who want a realistic funding shot without extra admin everywhere.",
      "Adelaide still expects students to think beyond the scholarship headline and plan for real living and relocation costs, which is the right way to read the city from Bangladesh.",
    ],
    sourceCards: [
      {
        label: "International student scholarships - Adelaide University",
        url: "https://adelaide.edu.au/study/scholarships/international-students-scholarships/",
        type: "Official",
        note: "Official Adelaide scholarships page for tuition reductions and international funding routes.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Queensland University of Technology": {
    universityName: "Queensland University of Technology",
    title: "Official QUT affordability signal",
    summary:
      "QUT feels practical because it treats international affordability as a whole-package question: tuition, scholarship percentage, living cost, and mandatory health cover all show up in the same official story.",
    highlights: [
      "QUT says high-achieving international students may access scholarships covering 25% of tuition, which matters more as a discount signal than a full-funding dream.",
      "The university publishes a broad monthly living-cost range, making Brisbane easier to compare against Melbourne or Sydney from a Bangladesh-first budget view.",
      "QUT also flags compulsory extras like overseas health cover and course-specific costs, which helps stop families from underestimating the real first-year bill.",
    ],
    sourceCards: [
      {
        label: "Fees, costs and scholarships - QUT",
        url: "https://www.qut.edu.au/study/fees-and-scholarships",
        type: "Official",
        note: "Official QUT page for scholarship coverage, living costs, and extra compulsory expenses.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Arizona State University": {
    universityName: "Arizona State University",
    title: "Official ASU cost and aid signal",
    summary:
      "Arizona State University is often treated as an accessible U.S. option, and its own international cost page helps students see both the total price and the funding limits more honestly.",
    highlights: [
      "ASU currently frames a full annual international cost of attendance at roughly USD 69,906 when tuition and living costs are combined.",
      "The New American University merit scholarship is one of the main official funding hooks for international students.",
      "The page also reminds students that private scholarships may matter because international students usually cannot rely on U.S. federal or state aid.",
    ],
    sourceCards: [
      {
        label: "International Student Cost of College - ASU",
        url: "https://admission.asu.edu/cost-aid/international",
        type: "Official",
        note: "Best official first stop for international cost of attendance and funding direction at ASU.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Illinois Chicago": {
    universityName: "University of Illinois Chicago",
    title: "Official UIC funding-documentation signal",
    summary:
      "UIC is a useful U.S. reality check because the university ties international affordability directly to financial documentation, not just tuition tables.",
    highlights: [
      "UIC requires international students to document sufficient funding before the initial I-20 is issued, so affordability is treated as a formal admissions condition.",
      "The university breaks cost into tuition, living expenses, and other yearly requirements, which gives families a fuller one-year planning lens.",
      "UIC also makes the funding-source paperwork explicit, which matters for students relying on family savings or sponsor support rather than vague promises.",
    ],
    sourceCards: [
      {
        label: "International Student Funding and Documentation Requirements - UIC",
        url: "https://ois.uic.edu/immigration/estimated-expenses/",
        type: "Official",
        note: "Official UIC page for funding proof, I-20 expectations, and total annual cost framing.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Texas at Arlington": {
    universityName: "University of Texas at Arlington",
    title: "Official UT Arlington affordability signal",
    summary:
      "UT Arlington presents itself as a practical U.S. option, and its official admissions page supports that story with a visible cost range plus a very active scholarship and aid message.",
    highlights: [
      "UTA publishes estimated international cost-of-attendance figures for both undergraduate and graduate students, which helps families see the full annual commitment early.",
      "The university frames scholarships and financial aid as a major part of the affordability story rather than an afterthought, including tuition-stabilizing tools and broad aid messaging.",
      "It still remains a U.S. cost decision, so the practical value comes from pairing the lower-profile brand with realistic funding expectations, not assuming the U.S. automatically becomes cheap.",
    ],
    sourceCards: [
      {
        label: "Tuition and Scholarships - UT Arlington",
        url: "https://www.uta.edu/admissions/afford",
        type: "Official",
        note: "Official UTA admissions page for cost of attendance and scholarship positioning.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Seoul National University": {
    universityName: "Seoul National University",
    title: "Official SNU admissions signal",
    summary:
      "Seoul National University feels strong on prestige, but its admissions home page shows that international applicants still need to treat timing and scholarship routes seriously.",
    highlights: [
      "SNU publishes visible international admission timelines for undergraduate and graduate intakes.",
      "The university points applicants toward scholarship information even before admission, which matters for affordability planning.",
      "Graduate applicants can also see dedicated fellowship or scholarship pathways like the SNU President Fellowship route.",
    ],
    sourceCards: [
      {
        label: "Admissions Home - Seoul National University",
        url: "https://en.snu.ac.kr/admission",
        type: "Official",
        note: "Official admissions hub for international undergraduate and graduate applicants.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Korea University": {
    universityName: "Korea University",
    title: "Official Korea University scholarship signal",
    summary:
      "Korea University stands out as a more realistic Korea option when the student is scholarship-aware, because the official GSIS funding page shows just how much tuition support can matter when performance stays strong.",
    highlights: [
      "The GSIS fee structure is published clearly, including tuition per semester and the one-time admission fee.",
      "Korea University highlights scholarship routes that can cover 50% to 100% of tuition, which changes the affordability story for strong applicants.",
      "Several awards come with real renewal conditions, so students need to read scholarship support as performance-based, not automatic.",
    ],
    sourceCards: [
      {
        label: "Scholarships - Korea University GSIS",
        url: "https://int.korea.edu/kuis/grad/admission_tuition.do",
        type: "Official",
        note: "Official Korea University page for tuition and major scholarship routes for international GSIS applicants.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Seoul": {
    universityName: "University of Seoul",
    title: "Official UOS value-and-scholarship signal",
    summary:
      "The University of Seoul is exactly the kind of Korea option budget-sensitive students should not miss. Its official pages combine public-university tuition logic with clear performance-based scholarships for continuing students.",
    highlights: [
      "UOS positions tuition as a structured public-university system rather than a prestige-priced Seoul premium story.",
      "Its current international-student scholarship page shows concrete ongoing awards, including major tuition reductions and even full tuition for top-performing students.",
      "The university also supports payment flexibility, which can matter for families managing cash flow more carefully than they would at a fully private Seoul institution.",
    ],
    sourceCards: [
      {
        label: "Registration and Tuition - University of Seoul",
        url: "https://www.uos.ac.kr/eng/web/contents/UOS_CampusLife_02_06_01",
        type: "Official",
        note: "Official UOS tuition and registration page with payment structure and fee-planning context.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "International Scholarship - University of Seoul",
        url: "https://www.uos.ac.kr/eng/web/contents/UOS_CampusLife_03_03",
        type: "Official",
        note: "Official UOS scholarship page showing ongoing tuition support for strong international students.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "KTH Royal Institute of Technology": {
    universityName: "KTH Royal Institute of Technology",
    title: "Official KTH tuition and scholarship signal",
    summary:
      "KTH is one of the clearest Swedish examples of how fee-paying master's students should think: tuition, application fee, scholarship odds, and first-year support all sit in the same official lane.",
    highlights: [
      "KTH’s official master's fee guidance shows that many two-year programs cluster around a SEK 342,000 total tuition level, though program variation matters.",
      "KTH highlights scholarships that can cover one or two years of tuition for fee-paying students, but living costs still stay outside that promise.",
      "The fee-paying student support package can include items like first-year accommodation guarantees or insurance support for some student groups.",
    ],
    sourceCards: [
      {
        label: "Application and tuition fees for master's studies - KTH",
        url: "https://www.kth.se/en/2.985/admissions/application-and-tuition-fees-for-master-s-studies-1.65817",
        type: "Official",
        note: "Official KTH overview for application fee, tuition pattern, and fee-paying support.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "KTH Scholarship",
        url: "https://www.kth.se/en/studies/master/test/fees-and-scholarships/kth-scholarship-1.72827",
        type: "Official",
        note: "Official scholarship page for fee-paying master's applicants.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Linköping University": {
    universityName: "Linköping University",
    title: "Official Linköping scholarship signal",
    summary:
      "Linköping is a serious Sweden value pick because the university is honest about what its scholarship can and cannot do: it can cut tuition meaningfully, but it will not remove Sweden's living-cost pressure.",
    highlights: [
      "LiU's international scholarship normally reduces tuition by about 50%, which makes the university one of the more usable Swedish options for strong applicants.",
      "The university also points students toward Swedish Institute routes, which can deepen the funding story for eligible nationalities and programs.",
      "Its own scholarship guidance still leaves room for Sweden's living costs to stay a major budgeting factor, which is exactly the kind of realism the app should surface.",
    ],
    sourceCards: [
      {
        label: "Scholarships - Linköping University",
        url: "https://liu.se/en/article/scholarships",
        type: "Official",
        note: "Official Linköping page for tuition-fee waivers and Sweden scholarship direction.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Lund University": {
    universityName: "Lund University",
    title: "Official Lund scholarship signal",
    summary:
      "Lund becomes much more compelling when the scholarship picture is understood properly. The university makes it clear that tuition support can be strong, but Sweden's living-cost reality still has to stand on its own.",
    highlights: [
      "Lund's own scholarship system can cover part or all of tuition for strong non-EU applicants, which is why it stays high on Swedish shortlists.",
      "The university also points students toward Swedish Institute scholarships that can cover both tuition and living expenses for eligible countries.",
      "Even with scholarships in play, Lund still warns students to think seriously about Sweden's living costs before committing.",
    ],
    sourceCards: [
      {
        label: "Scholarships and awards - Lund University",
        url: "https://www.lunduniversity.lu.se/study/admission-degree-studies/scholarships-and-awards",
        type: "Official",
        note: "Official Lund page for tuition-focused scholarships and Sweden-wide funding routes.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Tokyo": {
    universityName: "University of Tokyo",
    title: "Official UTokyo international admissions signal",
    summary:
      "The University of Tokyo is stronger than a simple prestige label. Its official international admissions system makes clear that English-taught routes, MEXT-linked paths, and research-student options all need to be read separately.",
    highlights: [
      "UTokyo maintains separate official paths for undergraduate, graduate, English-taught, and research-student admissions.",
      "The international admissions hub points students toward degree programs offered in English, which matters for realistic shortlisting.",
      "The same system also links MEXT-sponsored routes, making scholarship planning part of the official admissions picture instead of an afterthought.",
    ],
    sourceCards: [
      {
        label: "Undergraduate & Graduate Admissions - University of Tokyo",
        url: "https://www.u-tokyo.ac.jp/adm/inbound/en/programs-admissions.html",
        type: "Official",
        note: "Official international admissions hub for English programs, graduate study, and scholarship-linked routes.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Kyoto University": {
    universityName: "Kyoto University",
    title: "Official Kyoto tuition signal",
    summary:
      "Kyoto University is easier to judge than many Japanese options because the university publishes core tuition, admission fees, and exemption language in a very direct way.",
    highlights: [
      "Kyoto lists the standard annual tuition at JPY 535,800 for most undergraduate and graduate students, with a separate higher figure for law school.",
      "The university also publishes the admission fee and entrance examination fees openly, which helps families price the first-year commitment more accurately.",
      "Kyoto reminds international students to secure sufficient funds before arrival while still offering tuition-exemption routes for strong students in financial difficulty.",
    ],
    sourceCards: [
      {
        label: "Tuition and fees - Kyoto University",
        url: "https://www.kyoto-u.ac.jp/en/current/how-to/tuition/tuition-and-fees",
        type: "Official",
        note: "Official Kyoto University fee page for tuition, admission fees, and exemption context.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Osaka University": {
    universityName: "Osaka University",
    title: "Official Osaka fee-and-exemption signal",
    summary:
      "Osaka University gives students a very transparent Japan cost story. The official fee page shows the standard national-university pricing clearly and pairs it with exemption paths that matter to serious applicants.",
    highlights: [
      "Osaka publishes the standard annual tuition and matriculation fee clearly for undergraduate and graduate students.",
      "The university also maintains official exemption and deferral routes, which is important for students whose finances are strong enough to enter Japan but still need relief mechanisms.",
      "That combination keeps Osaka in the conversation as a practical Japan choice, not only a prestige option.",
    ],
    sourceCards: [
      {
        label: "Tuition Fees / Matriculation Fee - Osaka University",
        url: "https://www.osaka-u.ac.jp/en/campus/tuition/tuition.html",
        type: "Official",
        note: "Official Osaka University page for standard tuition, matriculation fee, and related cost planning.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Tsinghua University": {
    universityName: "Tsinghua University",
    title: "Official Tsinghua graduate-admissions signal",
    summary:
      "Tsinghua’s official graduate portal matters because it proves the university is not just a brand story; it has a large English-capable graduate ecosystem with explicit international-admissions support.",
    highlights: [
      "Tsinghua’s graduate admissions system covers a wide spread of departments and includes many programs taught fully in English.",
      "The university keeps an official portal specifically for international graduate applicants, which helps reduce guesswork.",
      "Financial aid, scholarships, and assistantship options are positioned as part of the international graduate pathway rather than hidden extras.",
    ],
    sourceCards: [
      {
        label: "THU Graduate Admissions for International Students",
        url: "https://yz.tsinghua.edu.cn/en/",
        type: "Official",
        note: "Official graduate-admissions portal for international applicants to Tsinghua.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Shanghai Jiao Tong University": {
    universityName: "Shanghai Jiao Tong University",
    title: "Official SJTU cost-and-scholarship signal",
    summary:
      "SJTU gives students a much clearer China decision frame because it publishes tuition, dorm, living estimates, and scholarship bands together instead of hiding them across several pages.",
    highlights: [
      "SJTU's international admissions pages break out tuition, dorm, living, books, and insurance, which makes the total-cost picture unusually concrete.",
      "The university also shows scholarship bands ranging from partial tuition support to a package that includes tuition and living allowance.",
      "Its scholarship rules make clear that performance and interview strength matter, so families should read the funding story as competitive rather than guaranteed.",
    ],
    sourceCards: [
      {
        label: "Fees and Scholarships - SJTU",
        url: "https://gc.sjtu.edu.cn/admission/international-undergraduate-admission/fees-and-scholarships/",
        type: "Official",
        note: "Official SJTU page covering tuition, living estimates, and scholarship tiers for international applicants.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Xiamen University": {
    universityName: "Xiamen University",
    title: "Official Xiamen cost-and-scholarship signal",
    summary:
      "Xiamen University is one of the cleaner China value plays because the official admissions system lays out fees, accommodation, and scholarship direction with unusual clarity.",
    highlights: [
      "Xiamen publishes the application fee, tuition range, and accommodation costs in one place, which makes the total cost picture easier to understand than at many peers.",
      "The university's official admissions pages also point directly toward Chinese Government and Xiamen University scholarships, which strengthens the affordability conversation.",
      "Because the fee range depends heavily on the program, Xiamen works best for students who compare subject fit and funding chance together rather than assuming one flat cheap-China story.",
    ],
    sourceCards: [
      {
        label: "Costs - Admissions Office of Xiamen University",
        url: "https://admissions.xmu.edu.cn/Admissions/Costs.htm",
        type: "Official",
        note: "Official Xiamen University admissions page for tuition, accommodation, and scholarship direction.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
};

export function getUniversityOfficialInsight(universityName: string) {
  return universityOfficialInsights[universityName];
}
