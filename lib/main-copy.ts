import type {
  PrioritySlug,
  StudyLevel,
  StudyTrackSlug,
} from "@/lib/decision-data";
import type { Locale } from "@/lib/locale";
import { repairMojibake } from "@/lib/text-repair";

const levelLabels = repairMojibake<Record<StudyLevel, Record<Locale, string>>>({
  Undergraduate: {
    en: "Undergraduate",
    bn: "স্নাতক",
  },
  Masters: {
    en: "Masters",
    bn: "মাস্টার্স",
  },
  PhD: {
    en: "PhD",
    bn: "পিএইচডি",
  },
  Other: {
    en: "Other",
    bn: "অন্যান্য",
  },
});

const trackLabels = repairMojibake<Record<
  StudyTrackSlug,
  {
    label: Record<Locale, string>;
    shortLabel: Record<Locale, string>;
  }
>>({
  business: {
    label: {
      en: "Business & Management",
      bn: "বিজনেস ও ম্যানেজমেন্ট",
    },
    shortLabel: {
      en: "Business",
      bn: "বিজনেস",
    },
  },
  mba: {
    label: {
      en: "MBA & Professional Business",
      bn: "এমবিএ ও প্রফেশনাল বিজনেস",
    },
    shortLabel: {
      en: "MBA",
      bn: "এমবিএ",
    },
  },
  "computer-science": {
    label: {
      en: "Computer Science & IT",
      bn: "কম্পিউটার সায়েন্স ও আইটি",
    },
    shortLabel: {
      en: "CS & IT",
      bn: "সিএস ও আইটি",
    },
  },
  engineering: {
    label: {
      en: "Engineering",
      bn: "ইঞ্জিনিয়ারিং",
    },
    shortLabel: {
      en: "Engineering",
      bn: "ইঞ্জিনিয়ারিং",
    },
  },
  "science-health": {
    label: {
      en: "Science, Health & Biotech",
      bn: "সায়েন্স, হেলথ ও বায়োটেক",
    },
    shortLabel: {
      en: "Science & Health",
      bn: "সায়েন্স ও হেলথ",
    },
  },
  "social-sciences": {
    label: {
      en: "Social Sciences & Economics",
      bn: "সোশ্যাল সায়েন্সেস ও ইকোনমিক্স",
    },
    shortLabel: {
      en: "Social Sciences",
      bn: "সোশ্যাল সায়েন্সেস",
    },
  },
  humanities: {
    label: {
      en: "Humanities & Arts",
      bn: "হিউম্যানিটিজ ও আর্টস",
    },
    shortLabel: {
      en: "Humanities",
      bn: "হিউম্যানিটিজ",
    },
  },
});

const priorityLabels = repairMojibake<Record<
  PrioritySlug,
  {
    label: Record<Locale, string>;
    description: Record<Locale, string>;
  }
>>({
  affordability: {
    label: {
      en: "Keep cost under control",
      bn: "খরচ নিয়ন্ত্রণে রাখুন",
    },
    description: {
      en: "Best when family budget matters more than prestige headlines.",
      bn: "যখন পরিবারের বাজেট ব্র্যান্ডের চেয়ে বেশি গুরুত্বপূর্ণ।",
    },
  },
  ranking: {
    label: {
      en: "Protect brand value",
      bn: "ব্র্যান্ড ভ্যালু ধরে রাখুন",
    },
    description: {
      en: "Best when reputation and subject strength matter most.",
      bn: "যখন সুনাম ও সাবজেক্ট শক্তি সবচেয়ে গুরুত্বপূর্ণ।",
    },
  },
  scholarships: {
    label: {
      en: "Maximize scholarship chance",
      bn: "স্কলারশিপের সম্ভাবনা বাড়ান",
    },
    description: {
      en: "Best when scholarship changes whether the plan is realistic at all.",
      bn: "যখন স্কলারশিপ ছাড়া পুরো পরিকল্পনাটাই বাস্তবসম্মত নয়।",
    },
  },
  career: {
    label: {
      en: "Improve job outcomes",
      bn: "ক্যারিয়ার সম্ভাবনা বাড়ান",
    },
    description: {
      en: "Best when employability and internships matter most.",
      bn: "যখন চাকরি ও ইন্টার্নশিপই প্রধান লক্ষ্য।",
    },
  },
  "long-term-stay": {
    label: {
      en: "Keep PR or migration open",
      bn: "পিআর বা দীর্ঘমেয়াদি থাকা খোলা রাখুন",
    },
    description: {
      en: "Best when staying after graduation matters to the family.",
      bn: "যখন গ্র্যাজুয়েশনের পরে থাকার অপশন পরিবারের কাছে গুরুত্বপূর্ণ।",
    },
  },
});

const fitBandLabels = repairMojibake<Record<string, Record<Locale, string>>>({
  "Programme review required": {
    en: "Programme review required",
    bn: "প্রোগ্রাম যাচাই প্রয়োজন",
  },
  "Strong fit": {
    en: "Strong fit",
    bn: "খুব ভালো ফিট",
  },
  "Good fit": {
    en: "Good fit",
    bn: "ভালো ফিট",
  },
  "Possible but selective": {
    en: "Possible but selective",
    bn: "সম্ভব, তবে বেছে নিতে হবে",
  },
  "Use only with clear reason": {
    en: "Use only with clear reason",
    bn: "শুধু পরিষ্কার কারণ থাকলে",
  },
  "Prestige pick": {
    en: "Prestige pick",
    bn: "প্রেস্টিজ পিক",
  },
  "Balanced option": {
    en: "Balanced option",
    bn: "ব্যালান্সড অপশন",
  },
  "Value pick": {
    en: "Value pick",
    bn: "ভ্যালু পিক",
  },
});

const subjectLabels = repairMojibake<Record<string, Record<Locale, string>>>({
  BBA: { en: "BBA", bn: "বিবিএ" },
  BCom: { en: "BCom", bn: "বিকম" },
  "Business Management": { en: "Business Management", bn: "বিজনেস ম্যানেজমেন্ট" },
  Finance: { en: "Finance", bn: "ফাইন্যান্স" },
  Accounting: { en: "Accounting", bn: "অ্যাকাউন্টিং" },
  MBA: { en: "MBA", bn: "এমবিএ" },
  "Business Analytics": { en: "Business Analytics", bn: "বিজনেস অ্যানালিটিক্স" },
  "Supply Chain": { en: "Supply Chain", bn: "সাপ্লাই চেইন" },
  "Executive MBA": { en: "Executive MBA", bn: "এক্সিকিউটিভ এমবিএ" },
  CSE: { en: "CSE", bn: "সিএসই" },
  Software: { en: "Software", bn: "সফটওয়্যার" },
  AI: { en: "AI", bn: "এআই" },
  Cybersecurity: { en: "Cybersecurity", bn: "সাইবার সিকিউরিটি" },
  "Data Science": { en: "Data Science", bn: "ডাটা সায়েন্স" },
  EEE: { en: "EEE", bn: "ইইই" },
  Civil: { en: "Civil", bn: "সিভিল" },
  Mechanical: { en: "Mechanical", bn: "মেকানিক্যাল" },
  Industrial: { en: "Industrial", bn: "ইন্ডাস্ট্রিয়াল" },
  Chemical: { en: "Chemical", bn: "কেমিক্যাল" },
  "Public Health": { en: "Public Health", bn: "পাবলিক হেলথ" },
  Biotech: { en: "Biotech", bn: "বায়োটেক" },
  Pharmacy: { en: "Pharmacy", bn: "ফার্মেসি" },
  Biology: { en: "Biology", bn: "বায়োলজি" },
  "Health Sciences": { en: "Health Sciences", bn: "হেলথ সায়েন্সেস" },
  Economics: { en: "Economics", bn: "ইকোনমিক্স" },
  "Development Studies": { en: "Development Studies", bn: "ডেভেলপমেন্ট স্টাডিজ" },
  "International Relations": { en: "International Relations", bn: "ইন্টারন্যাশনাল রিলেশনস" },
  Policy: { en: "Policy", bn: "পলিসি" },
  Education: { en: "Education", bn: "এডুকেশন" },
  English: { en: "English", bn: "ইংরেজি" },
  Media: { en: "Media", bn: "মিডিয়া" },
  Communication: { en: "Communication", bn: "কমিউনিকেশন" },
  History: { en: "History", bn: "ইতিহাস" },
  Design: { en: "Design", bn: "ডিজাইন" },
});

type MainCopy = {
  nav: {
    start: string;
    countries: string;
    universities: string;
    scholarships: string;
    costs: string;
    shortlist: string;
  };
  header: {
    tagline: string;
    buildShortlist: string;
    signIn: string;
    signOut: string;
  };
  mobileMenu: {
    menu: string;
    close: string;
    quickNavigation: string;
    moveWithoutLosingPlace: string;
    open: string;
  };
  common: {
    step: string;
    of: string;
    selected: string;
    change: string;
    back: string;
    next: string;
    insideBudget: string;
    needsCarefulPlanning: string;
    budgetStretch: string;
    whyTheseSurfaced: string;
    explainToFamily: string;
    compareCountries: string;
    compareUniversities: string;
    saveCountry: string;
    savedCountry: string;
    saveUniversity: string;
    savedUniversity: string;
    openCountryPage: string;
    openUniversityPage: string;
    openShortlist: string;
    budgetCapPrefix: string;
    topCountries: string;
    universityPicks: string;
    anySubjectInTrack: string;
  };
  home: {
    badge: string;
    title: string;
    intro: string;
    helper: string;
    steps: {
      level: {
        title: string;
        hint: string;
      };
      track: {
        title: string;
        hint: string;
      };
      subject: {
        title: string;
        hint: string;
      };
      budget: {
        title: string;
        hint: string;
      };
      priority: {
        title: string;
        hint: string;
      };
    };
    resultEyebrow: string;
    resultTitle: string;
    resultSubtitle: string;
    howItWorksTitle: string;
    howItWorksBody: string;
    parentBlockTitle: string;
    parentBlockBody: string;
    placeholderTitle: string;
    placeholderBody: string;
    shortlistHandoff: string;
  };
  shortlist: {
    eyebrow: string;
    title: string;
    intro: string;
    surfacedTitle: string;
    surfacedBody: string;
    budgetTitle: string;
    subjectTitle: string;
    familySummaryTitle: string;
    familySummaryBody: string;
    savedCountriesTitle: string;
    savedCountriesEmpty: string;
    savedUniversitiesTitle: string;
    savedUniversitiesEmpty: string;
  };
  compareCountries: {
    eyebrow: string;
    title: string;
    intro: string;
    readTitle: string;
    readBody: string;
    disciplineTitle: string;
  };
  compareUniversities: {
    eyebrow: string;
    title: string;
    intro: string;
    readTitle: string;
    readBody: string;
    disciplineTitle: string;
  };
  destinations: {
    eyebrow: string;
    title: string;
    intro: string;
  };
  universities: {
    eyebrow: string;
    title: string;
    intro: string;
  };
};

const mainCopy = repairMojibake<Record<Locale, MainCopy>>({
  en: {
    nav: {
      start: "Start",
      countries: "Countries",
      universities: "Universities",
      scholarships: "Scholarships",
      costs: "Costs",
      shortlist: "Shortlist",
    },
    header: {
      tagline: "Official-source decision planning",
      buildShortlist: "Build my shortlist",
      signIn: "Sign in",
      signOut: "Sign out",
    },
    mobileMenu: {
      menu: "Menu",
      close: "Close",
      quickNavigation: "Quick navigation",
      moveWithoutLosingPlace: "Move through the app without losing your place.",
      open: "Open",
    },
    common: {
      step: "Step",
      of: "of",
      selected: "Selected",
      change: "Change",
      back: "Back",
      next: "Next",
      insideBudget: "Inside budget",
      needsCarefulPlanning: "Needs careful planning",
      budgetStretch: "Budget stretch",
      whyTheseSurfaced: "Why these surfaced",
      explainToFamily: "Explain to family",
      compareCountries: "Compare countries",
      compareUniversities: "Compare universities",
      saveCountry: "Save country",
      savedCountry: "Saved country",
      saveUniversity: "Save university",
      savedUniversity: "Saved university",
      openCountryPage: "Open country page",
      openUniversityPage: "Open university page",
      openShortlist: "Open shortlist workspace",
      budgetCapPrefix: "Budget cap",
      topCountries: "Launch-country research lanes",
      universityPicks: "University listings to review",
      anySubjectInTrack: "Any subject in this track",
    },
    home: {
      badge:
        "Built for Bangladeshi students and parents who want an evidence-first study-abroad plan",
      title:
        "Build an evidence-first plan for the countries and universities you want to investigate.",
      intro:
        "Most students lose months jumping between rankings, random advice, and consultancy promises. Start here instead. Tell us what you want to study, what the family can really carry, and what matters most. We will help you verify the launch destinations before you spend money.",
      helper:
        "No tab maze. No prestige fantasy. Just a clear research plan you can discuss with family today.",
      steps: {
        level: {
          title: "What level are you planning for?",
          hint: "Start with UG, Masters, or PhD so you do not waste time on the wrong path.",
        },
        track: {
          title: "Which study lane are you actually pursuing?",
          hint: "Choose the broad lane first. The exact subject comes next.",
        },
        subject: {
          title: "Which exact subject is closest to your real plan?",
          hint: "This is where the answer becomes real. BBA, CSE, EEE, Public Health, and other choices do not lead to the same shortlist.",
        },
        budget: {
          title: "What can the family realistically carry?",
          hint: "Choose what the family can truly carry, not the number that sounds brave for two minutes.",
        },
        priority: {
          title: "What matters most right now?",
          hint: "This changes the order of the answer, not just the wording around it.",
        },
      },
      resultEyebrow: "Your first answer",
      resultTitle:
        "These are the launch destinations and university listings to investigate.",
      resultSubtitle:
        "Start with current programme evidence. Then use cost, scholarship, and official-policy checks before you shortlist a university.",
      howItWorksTitle: "Why these surfaced",
      howItWorksBody:
        "We keep your subject, budget, and priority visible while you verify current programme, cost, scholarship, and official-policy evidence.",
      parentBlockTitle: "Show this to family",
      parentBlockBody:
        "Each research lane keeps the budget, scholarship dependency, and a caution visible. Use that evidence to decide whether an option deserves more time.",
      placeholderTitle: "Your first shortlist will appear here.",
      placeholderBody:
        "You will see the five launch destinations, current official-source links, and the next actions needed to form an evidence-backed shortlist.",
      shortlistHandoff: "Choose the routes you want to investigate, then move into the shortlist workspace for comparison.",
    },
    shortlist: {
      eyebrow: "Shortlist workspace",
      title: "Keep only the options that still feel honest after the first answer.",
      intro:
        "Use this screen to pressure-test the launch routes you selected. Keep only options that still hold up after current evidence checks.",
      surfacedTitle: "Why these countries surfaced",
      surfacedBody:
        "These launch routes are not sorted by fit or budget. Use your chosen priority as a research lens, then check the current evidence.",
      budgetTitle: "Current budget lens",
      subjectTitle: "Exact subject note",
      familySummaryTitle: "Family summary",
      familySummaryBody:
        "This workspace is for the evidence-review conversation: what has current support, what still needs funding evidence, and what should be cut now.",
      savedCountriesTitle: "Saved country shortlist",
      savedCountriesEmpty: "No countries saved yet.",
      savedUniversitiesTitle: "Saved university shortlist",
      savedUniversitiesEmpty: "No universities saved yet.",
    },
    compareCountries: {
      eyebrow: "Country compare",
      title: "Compare the countries before you waste time on the wrong university list.",
      intro:
        "Put the countries side by side and ask the real question: which option still makes sense after subject fit, scholarship reality, living pressure, work rules, and family discussion are all placed on the same table.",
      readTitle: "How to read this",
      readBody:
        "A country deserves more research only if the money story is believable, the housing and living pressure look survivable, and the work or long-term path still makes sense for a Bangladeshi family.",
      disciplineTitle: "Compare with discipline",
    },
    compareUniversities: {
      eyebrow: "University compare",
      title: "Compare the shortlist before another random tab steals your attention.",
      intro:
        "Put the serious options side by side, then ask which one still feels worth the money once subject fit, first-year cost, work reality, and long-term outcome are read together.",
      readTitle: "Track read",
      readBody:
        "The stronger choice is not always the loudest global brand. Look for the university that gives you the clearest subject signal, a believable cost story, and a work path that still makes sense after the excitement wears off.",
      disciplineTitle: "Compare with discipline",
    },
    destinations: {
      eyebrow: "Countries",
      title: "Compare countries the way a student and family actually decide.",
      intro:
        "Start from study track, budget, and what matters most. Kill weak options early, then go deeper only where the fit still looks honest.",
    },
    universities: {
      eyebrow: "Universities",
      title: "Compare universities across countries without losing the subject lens.",
      intro:
        "Use this when the student already knows the subject lane and now needs to ask which university still looks sensible after cost, work, and family pressure are placed on the table together.",
    },
  },
  bn: {
    nav: {
      start: "শুরু",
      countries: "দেশ",
      universities: "বিশ্ববিদ্যালয়",
      scholarships: "স্কলারশিপ",
      costs: "খরচ",
      shortlist: "শর্টলিস্ট",
    },
    header: {
      tagline: "সিদ্ধান্ত-কেন্দ্রিক স্টাডি প্ল্যানিং",
      buildShortlist: "আমার শর্টলিস্ট বানান",
      signIn: "সাইন ইন",
      signOut: "সাইন আউট",
    },
    mobileMenu: {
      menu: "মেনু",
      close: "বন্ধ",
      quickNavigation: "দ্রুত নেভিগেশন",
      moveWithoutLosingPlace: "অ্যাপের ভেতরে ঘুরুন, কিন্তু জায়গা হারাবেন না।",
      open: "খুলুন",
    },
    common: {
      step: "ধাপ",
      of: "এর মধ্যে",
      selected: "নির্বাচিত",
      change: "বদলান",
      back: "পেছনে",
      next: "পরের ধাপ",
      insideBudget: "বাজেটের ভেতরে",
      needsCarefulPlanning: "সাবধানে পরিকল্পনা দরকার",
      budgetStretch: "বাজেট টানতে হবে",
      whyTheseSurfaced: "এগুলো কেন এসেছে",
      explainToFamily: "পরিবারকে বোঝান",
      compareCountries: "দেশ তুলনা করুন",
      compareUniversities: "বিশ্ববিদ্যালয় তুলনা করুন",
      saveCountry: "দেশ সেভ করুন",
      savedCountry: "দেশ সেভ করা আছে",
      saveUniversity: "বিশ্ববিদ্যালয় সেভ করুন",
      savedUniversity: "বিশ্ববিদ্যালয় সেভ করা আছে",
      openCountryPage: "দেশের পেজ খুলুন",
      openUniversityPage: "বিশ্ববিদ্যালয়ের পেজ খুলুন",
      openShortlist: "শর্টলিস্ট ওয়ার্কস্পেস খুলুন",
      budgetCapPrefix: "বাজেট সীমা",
      topCountries: "শীর্ষ ৩টি দেশ",
      universityPicks: "বিশ্ববিদ্যালয় পিক",
      anySubjectInTrack: "এই ট্র্যাকের যেকোনো সাবজেক্ট",
    },
    home: {
      badge: "বাংলাদেশি শিক্ষার্থী এবং সিদ্ধান্তে অর্থ দিচ্ছেন এমন পরিবারদের জন্য",
      title: "পাঁচটি প্রশ্নের উত্তর দিন। একই স্ক্রিনে দেশ ও বিশ্ববিদ্যালয়ের পরামর্শ দেখুন।",
      intro:
        "এই হোমপেজটি যেন ডিরেক্টরি না হয়ে কাউন্সেলরের মতো কাজ করে। লেভেল, সাবজেক্ট, পরিবারের বাজেট, আর কোন বিষয়টি বেশি গুরুত্বপূর্ণ - এগুলো দিয়েই শুরু করুন।",
      helper:
        "প্রথম সৎ উত্তর পেতে আপনাকে পাঁচটা পেজ ঘুরতে হবে না।",
      steps: {
        level: {
          title: "আপনি কোন লেভেলের জন্য পরিকল্পনা করছেন?",
          hint: "আগে ডিগ্রির ধাপ ঠিক করুন, তাহলে র‍্যাঙ্কিংও সঠিক লেন্সে পড়বে।",
        },
        track: {
          title: "আপনি আসলে কোন স্টাডি লেনে যেতে চান?",
          hint: "আগে বড় লেনটি বাছুন, তারপর একদম নির্দিষ্ট সাবজেক্টে আসব।",
        },
        subject: {
          title: "আপনার আসল পরিকল্পনার সবচেয়ে কাছের সাবজেক্ট কোনটি?",
          hint: "এখানেই BBA, CSE, EEE, Public Health-এর মতো বাস্তব পছন্দগুলো উত্তর বদলাতে শুরু করে।",
        },
        budget: {
          title: "পরিবার বাস্তবে কতটা বহন করতে পারবে?",
          hint: "প্রেস্টিজের আগে বাজেট বাছুন, না হলে পরিকল্পনাটা আসলের চেয়ে সহজ মনে হবে।",
        },
        priority: {
          title: "এই মুহূর্তে কোন বিষয়টি সবচেয়ে গুরুত্বপূর্ণ?",
          hint: "এটা শুধু ভাষা বদলায় না, রিকমেন্ডেশনের ক্রমও বদলায়।",
        },
      },
      resultEyebrow: "আপনার প্রথম উত্তর",
      resultTitle: "এখানে সেই দেশ ও বিশ্ববিদ্যালয় পিকগুলো আছে যেগুলো আগে খোলা উচিত।",
      resultSubtitle:
        "আগে শক্তিশালী দেশের উত্তর থেকে শুরু করুন, তারপর বিশ্ববিদ্যালয়গুলোকে সহায়ক প্রমাণ হিসেবে পড়ুন।",
      howItWorksTitle: "এগুলো কেন এসেছে",
      howItWorksBody:
        "আমরা আগে সাবজেক্ট ফিট দেখি, তারপর পরিবারের বাজেট টিকে থাকে কিনা দেখি, তারপর আপনার প্রায়োরিটি লেন্স বসাই - যাতে শর্টলিস্ট সত্যিই আপনার বাস্তবতার সাথে মেলে।",
      parentBlockTitle: "পরিবারকে এভাবে বোঝান",
      parentBlockBody:
        "প্রথম রিকমেন্ডেশনটি বাজেটের সত্য, স্কলারশিপ নির্ভরতা, আর একটি সৎ সতর্কতার সাথে দেখান। সাধারণত এটুকুই বোঝায় অপশনটি আরও গভীরভাবে দেখার মতো কিনা।",
      placeholderTitle: "পাঁচটি ধাপ শেষ হলেই এখানেই আপনার উত্তর দেখা যাবে।",
      placeholderBody:
        "এই স্ক্রিন না ছাড়িয়েই শীর্ষ ৩টি দেশ, প্রতি দেশে ২টি বিশ্ববিদ্যালয় পিক, আর পরিবার-বান্ধব ব্যাখ্যা পাবেন।",
      shortlistHandoff:
        "এগুলো ঠিক মনে হলে আরও গভীর তুলনার জন্য শর্টলিস্ট ওয়ার্কস্পেসে যান।",
    },
    shortlist: {
      eyebrow: "শর্টলিস্ট ওয়ার্কস্পেস",
      title: "প্রথম উত্তরের পর যেগুলো এখনও সৎভাবে টিকে আছে, শুধু সেগুলো রাখুন।",
      intro:
        "এই স্ক্রিনে প্রথম রিকমেন্ডেশনকে চাপ দিয়ে দেখুন। শক্তিশালী অপশনগুলোই ছাত্র আর পরিবারের সামনে টিকে থাকা উচিত।",
      surfacedTitle: "এই দেশগুলো কেন এসেছে",
      surfacedBody:
        "আমরা আগে সাবজেক্ট ফিটে সাজাই, তারপর বাজেট টিকে থাকে কিনা দেখি, তারপর আপনার প্রায়োরিটি লেন্স প্রয়োগ করি।",
      budgetTitle: "বর্তমান বাজেট লেন্স",
      subjectTitle: "নির্দিষ্ট সাবজেক্ট নোট",
      familySummaryTitle: "পরিবারের সারাংশ",
      familySummaryBody:
        "এই ওয়ার্কস্পেসটি প্রথম রিকমেন্ডেশনের পরের কথোপকথনের জন্য: কী এখনও ফিট করছে, কোথায় ফান্ডিং দরকার, আর কী এখনই বাদ দেওয়া উচিত।",
      savedCountriesTitle: "সেভ করা দেশের শর্টলিস্ট",
      savedCountriesEmpty: "এখনও কোনো দেশ সেভ করা নেই।",
      savedUniversitiesTitle: "সেভ করা বিশ্ববিদ্যালয়ের শর্টলিস্ট",
      savedUniversitiesEmpty: "এখনও কোনো বিশ্ববিদ্যালয় সেভ করা নেই।",
    },
    compareCountries: {
      eyebrow: "দেশ তুলনা",
      title: "বিশ্ববিদ্যালয়ের লোগোতে আটকে যাওয়ার আগে দেশগুলো তুলনা করুন।",
      intro:
        "দেশগুলোকে পাশাপাশি রাখুন, তারপর দেখুন সাবজেক্ট ফিট, স্কলারশিপ বাস্তবতা, জীবনযাত্রার চাপ, কাজের নিয়ম, আর পরিবারকে বোঝানোর যুক্তি - সব একসাথে পড়লে কোনটি এখনও সৎ লাগে।",
      readTitle: "এভাবে পড়ুন",
      readBody:
        "কোনো দেশের স্কলারশিপ পথ বিশ্বাসযোগ্য না হলে, থাকা-খাওয়ার গল্প টেকসই না হলে, বা কাজ ও দীর্ঘমেয়াদি ফল বাস্তবসম্মত না হলে, সেখানে বিশ্ববিদ্যালয় ব্রাউজিংয়ে গভীরে যাওয়ার মানে নেই।",
      disciplineTitle: "শৃঙ্খলা দিয়ে তুলনা করুন",
    },
    compareUniversities: {
      eyebrow: "বিশ্ববিদ্যালয় তুলনা",
      title: "আরেকটা ট্যাব মনোযোগ চুরি করার আগে শর্টলিস্ট তুলনা করুন।",
      intro:
        "সিরিয়াস অপশনগুলো পাশাপাশি রাখুন, তারপর দেখুন সাবজেক্ট ফিট, প্রথম বছরের খরচ, কাজের বাস্তবতা, আর দীর্ঘমেয়াদি ফল একসাথে পড়লে কোনটি এখনও সৎ লাগে।",
      readTitle: "ট্র্যাক লেন্সে পড়ুন",
      readBody:
        "সবচেয়ে জোরে শোনা যায় এমন গ্লোবাল ব্র্যান্ডই সবসময় সেরা না। যে বিশ্ববিদ্যালয় পরিষ্কার সাবজেক্ট সিগন্যাল, বিশ্বাসযোগ্য খরচের গল্প, আর বাস্তব কাজের পথ দেয় - সেটাকেই এগিয়ে রাখুন।",
      disciplineTitle: "শৃঙ্খলা দিয়ে তুলনা করুন",
    },
    destinations: {
      eyebrow: "দেশ",
      title: "একজন শিক্ষার্থী আর পরিবার যেভাবে সিদ্ধান্ত নেয়, সেভাবেই দেশ তুলনা করুন।",
      intro:
        "স্টাডি ট্র্যাক, বাজেট, আর কোন বিষয়টি বেশি গুরুত্বপূর্ণ - সেখান থেকে শুরু করুন। দুর্বল অপশন দ্রুত বাদ দিন, তারপর শুধু যেখানে ফিট সৎ মনে হয় সেখানে গভীরে যান।",
    },
    universities: {
      eyebrow: "বিশ্ববিদ্যালয়",
      title: "সাবজেক্ট লেন্স না হারিয়ে বিভিন্ন দেশের বিশ্ববিদ্যালয় তুলনা করুন।",
      intro:
        "যখন ছাত্র সাবজেক্ট লেন ঠিক করে ফেলেছে, তখন এই স্ক্রিনটি জিজ্ঞেস করে: খরচ, কাজ, আর পরিবারের চাপ একসাথে টেবিলে রাখলে কোন বিশ্ববিদ্যালয় এখনও যুক্তিযুক্ত দেখায়?",
    },
  },
});

const mainJourneyCopyOverrides: Partial<
  Record<
    Locale,
    {
      header?: Partial<MainCopy["header"]>;
      compareCountries?: Partial<MainCopy["compareCountries"]>;
      compareUniversities?: Partial<MainCopy["compareUniversities"]>;
      home?: Omit<Partial<MainCopy["home"]>, "steps"> & {
        steps?: {
          [K in keyof MainCopy["home"]["steps"]]?: Partial<
            MainCopy["home"]["steps"][K]
          >;
        };
      };
    }
  >
> = {
  bn: {
    header: {
      tagline: "বাস্তবসম্মত দেশ ও বিশ্ববিদ্যালয় বাছাই",
    },
    compareCountries: {
      title: "ভুল বিশ্ববিদ্যালয়ের তালিকায় সময় নষ্ট করার আগে দেশগুলো তুলনা করুন।",
      intro:
        "দেশগুলোকে পাশাপাশি রেখে আসল প্রশ্নটা করুন: সাবজেক্ট ফিট, স্কলারশিপের বাস্তবতা, জীবনযাত্রার চাপ, কাজের নিয়ম, আর পারিবারিক আলোচনা - সব একসাথে টেবিলে রাখলে কোন অপশনটা এখনও ঠিক মনে হয়?",
      readBody:
        "কোনো দেশ তখনই বেশি সময় পাওয়ার যোগ্য, যখন টাকার গল্পটা বিশ্বাসযোগ্য, থাকা-খাওয়ার চাপ টেকসই, আর কাজ বা দীর্ঘমেয়াদি পথটা বাংলাদেশি পরিবারের জন্য এখনও যুক্তিযুক্ত থাকে।",
    },
    compareUniversities: {
      title: "আরেকটা এলোমেলো ট্যাব মনোযোগ চুরি করার আগে শর্টলিস্ট তুলনা করুন।",
      intro:
        "সিরিয়াস অপশনগুলো পাশাপাশি রেখে দেখুন, সাবজেক্ট ফিট, প্রথম বছরের খরচ, কাজের বাস্তবতা, আর দীর্ঘমেয়াদি ফল একসাথে পড়লে কোন বিশ্ববিদ্যালয়টায় টাকা দেওয়া এখনও যৌক্তিক মনে হয়।",
      readBody:
        "সবচেয়ে জোরে শোনা যায় এমন গ্লোবাল ব্র্যান্ডই সবসময় সেরা পছন্দ না। যে বিশ্ববিদ্যালয় পরিষ্কার সাবজেক্ট সিগন্যাল, বিশ্বাসযোগ্য খরচের গল্প, আর কাজের বাস্তব পথ দেয়, সেটাকেই এগিয়ে রাখুন।",
    },
    home: {
      badge:
        "বাংলাদেশি শিক্ষার্থী ও অভিভাবকদের জন্য, যারা দ্রুত বাস্তবসম্মত শর্টলিস্ট চান",
      title:
        "আপনার সাবজেক্ট, বাজেট, আর ভবিষ্যৎ পরিকল্পনার সঙ্গে কোন দেশ ও বিশ্ববিদ্যালয় সত্যি মেলে, সেটা দেখুন।",
      intro:
        "অনেক শিক্ষার্থী মাসের পর মাস র‍্যাঙ্কিং, ইউটিউব, আর নানা রকম পরামর্শের মধ্যে ঘুরে বেড়ায়। এখানে সেখান থেকেই মুক্তি। কী পড়তে চান, পরিবার কতটা খরচ নিতে পারবে, আর আপনার কাছে এখন কোন বিষয়টি সবচেয়ে জরুরি - এগুলো বলুন, আমরা আগে কোন অপশনগুলো দেখা উচিত তা দেখাব।",
      helper:
        "অযথা অনেক ট্যাব খোলার দরকার নেই। পরিবারের সঙ্গে আজই আলোচনা করার মতো একটি পরিষ্কার প্রথম উত্তর পান।",
      steps: {
        level: {
          hint: "UG, Masters, নাকি PhD - এটা আগে ঠিক করুন, তাহলে ভুল পথে সময় নষ্ট হবে না।",
        },
        track: {
          hint: "আগে বড় লেনটি বেছে নিন। পরের ধাপে একদম নির্দিষ্ট সাবজেক্টে যাব।",
        },
        subject: {
          hint: "এখানেই উত্তরটা বাস্তব হয়। BBA, CSE, EEE, Public Health - সবগুলোর শর্টলিস্ট এক হয় না।",
        },
        budget: {
          hint: "যেটা পরিবার সত্যি বহন করতে পারবে সেটা বাছুন, দুই মিনিটের জন্য সাহসী শোনায় এমন সংখ্যা নয়।",
        },
        priority: {
          hint: "এটা শুধু ভাষা বদলায় না, উত্তরের ক্রমও বদলে দেয়।",
        },
      },
      resultTitle:
        "এখানে সেই দেশ ও বিশ্ববিদ্যালয়গুলোর তালিকা আছে যেগুলো আগে দেখা সবচেয়ে বেশি যুক্তিযুক্ত।",
      resultSubtitle:
        "আগে দেশের ফিট দেখুন। তারপর বিশ্ববিদ্যালয়গুলোকে প্রমাণ হিসেবে ব্যবহার করুন, শুধু লোগো দেখে দৌড়াবেন না।",
      howItWorksBody:
        "আমরা আগে সাবজেক্ট ফিট দেখি, তারপর টাকার বাস্তবতা টিকে থাকে কি না দেখি, তারপর আপনার প্রায়োরিটি বসাই - যাতে শর্টলিস্টটি পরিবারের সত্যিকারের বাস্তবতার সঙ্গে মেলে।",
      parentBlockBody:
        "প্রতিটি রিকমেন্ডেশনের সঙ্গে থাকবে বাজেটের সত্য, স্কলারশিপের ওপর কতটা নির্ভর করছে, আর একটি সৎ সতর্কতা। সাধারণত এটুকুই বোঝায় অপশনটি সময় দেওয়ার মতো কি না।",
      placeholderTitle: "আপনার প্রথম শর্টলিস্ট এখানেই দেখা যাবে।",
      placeholderBody:
        "এই স্ক্রিন না ছাড়িয়েই ৩টি দেশ, প্রতি দেশের জন্য ২টি বিশ্ববিদ্যালয় পিক, আর বাসায় দেখানোর মতো সহজ ব্যাখ্যা পাবেন।",
    },
  },
};

export function getMainCopy(locale: Locale) {
  const copy = mainCopy[locale];
  const override = mainJourneyCopyOverrides[locale];

  const merged = !override ? copy : {
    ...copy,
    header: {
      ...copy.header,
      ...override.header,
    },
    compareCountries: {
      ...copy.compareCountries,
      ...override.compareCountries,
    },
    compareUniversities: {
      ...copy.compareUniversities,
      ...override.compareUniversities,
    },
    home: {
      ...copy.home,
      ...override.home,
      steps: {
        ...copy.home.steps,
        level: {
          ...copy.home.steps.level,
          ...override.home?.steps?.level,
        },
        track: {
          ...copy.home.steps.track,
          ...override.home?.steps?.track,
        },
        subject: {
          ...copy.home.steps.subject,
          ...override.home?.steps?.subject,
        },
        budget: {
          ...copy.home.steps.budget,
          ...override.home?.steps?.budget,
        },
        priority: {
          ...copy.home.steps.priority,
          ...override.home?.steps?.priority,
        },
      },
    },
  };

  if (locale !== "bn") {
    return merged;
  }

  return {
    ...merged,
    common: {
      ...merged.common,
      topCountries: "লঞ্চ-দেশের গবেষণা পথ",
      universityPicks: "পর্যালোচনার জন্য বিশ্ববিদ্যালয় তালিকা",
    },
    header: {
      ...merged.header,
      tagline: "অফিসিয়াল সোর্সভিত্তিক সিদ্ধান্ত পরিকল্পনা",
    },
    home: {
      ...merged.home,
      badge: "প্রমাণভিত্তিক বিদেশে পড়াশোনার পরিকল্পনা চান এমন বাংলাদেশি শিক্ষার্থী ও পরিবারের জন্য",
      title: "যে দেশ ও বিশ্ববিদ্যালয় নিয়ে ভাবছেন, সেগুলোর জন্য প্রমাণভিত্তিক পরিকল্পনা তৈরি করুন।",
      intro: "র‍্যাঙ্কিং, এলোমেলো পরামর্শ ও কনসালটেন্সির প্রতিশ্রুতির মধ্যে সময় নষ্ট না করে, কী পড়তে চান, পরিবার কী বহন করতে পারে এবং কী গুরুত্বপূর্ণ—সেটা বলুন। টাকা খরচের আগে পাঁচটি লঞ্চ-দেশের বর্তমান তথ্য যাচাই করতে সাহায্য করব।",
      helper: "অনেক ট্যাব নয়। আজই পরিবারের সঙ্গে আলোচনা করার মতো একটি স্পষ্ট গবেষণা পরিকল্পনা পান।",
      resultTitle: "লঞ্চ-দেশ ও বিশ্ববিদ্যালয়ের তালিকা যাচাই করুন।",
      resultSubtitle: "বর্তমান প্রোগ্রাম তথ্য দিয়ে শুরু করুন। তারপর খরচ, স্কলারশিপ এবং অফিসিয়াল নীতিমালা যাচাই করে বিশ্ববিদ্যালয় শর্টলিস্ট করুন।",
      howItWorksBody: "আপনার বিষয়, বাজেট ও অগ্রাধিকার সামনে রেখে বর্তমান প্রোগ্রাম, খরচ, স্কলারশিপ এবং অফিসিয়াল নীতিমালার প্রমাণ যাচাই করুন।",
      parentBlockBody: "প্রতিটি গবেষণা পথে বাজেট, স্কলারশিপ-নির্ভরতা ও সতর্কতা দেখুন। এই প্রমাণ দেখে সিদ্ধান্ত নিন কোনো অপশনে আরও সময় দেওয়া উচিত কি না।",
      placeholderBody: "পাঁচটি লঞ্চ-দেশ, বর্তমান অফিসিয়াল সোর্সের লিংক এবং প্রমাণভিত্তিক শর্টলিস্ট তৈরির পরের ধাপগুলো এখানে দেখবেন।",
      shortlistHandoff: "যে পথগুলো যাচাই করতে চান সেগুলো বাছুন, তারপর তুলনার জন্য শর্টলিস্ট ওয়ার্কস্পেসে যান।",
    },
  };
}

export function getLocalizedLevelLabel(level: StudyLevel, locale: Locale) {
  return levelLabels[level][locale];
}

export function getLocalizedTrackLabel(
  track: StudyTrackSlug,
  locale: Locale,
) {
  return trackLabels[track].label[locale];
}

export function getLocalizedTrackShortLabel(
  track: StudyTrackSlug,
  locale: Locale,
) {
  return trackLabels[track].shortLabel[locale];
}

export function getLocalizedPriorityLabel(
  priority: PrioritySlug,
  locale: Locale,
) {
  return priorityLabels[priority].label[locale];
}

export function getLocalizedPriorityDescription(
  priority: PrioritySlug,
  locale: Locale,
) {
  return priorityLabels[priority].description[locale];
}

export function getLocalizedFitBand(label: string, locale: Locale) {
  return fitBandLabels[label]?.[locale] ?? label;
}

export function getLocalizedSubjectLabel(subject: string, locale: Locale) {
  return subjectLabels[subject]?.[locale] ?? subject;
}
