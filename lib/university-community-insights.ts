import type { SourceRecord } from "@/lib/site-data";

export type UniversityCommunityInsight = {
  universityName: string;
  title: string;
  summary: string;
  highlights: string[];
  sourceCards: SourceRecord[];
};

const snapshotDate = "April 19, 2026";

const universityCommunityInsights: Record<string, UniversityCommunityInsight> = {
  "Memorial University of Newfoundland": {
    universityName: "Memorial University of Newfoundland",
    title: "Student reality around MUN",
    summary:
      "Public student discussion around Memorial is surprisingly consistent: the university still feels like a strong value play, but students repeatedly warn newcomers not to build the plan around easy part-time work or last-minute housing confidence.",
    highlights: [
      "Students often say St. John's can feel safe and active enough for study life, but not like a giant job market that will effortlessly absorb every newcomer.",
      "Housing advice is unusually consistent: students repeatedly recommend securing campus housing or a serious housing plan early instead of assuming off-campus options will stay easy near arrival.",
      "Part-time work is described as possible but competitive, with campus jobs and retail or food-service roles mentioned more often than any easy professional-track side job.",
    ],
    sourceCards: [
      {
        label: "Reddit: Housing and job prospects at Memorial",
        url: "https://www.reddit.com/r/memorialuniversity/comments/1hg9p5v/",
        type: "Community",
        note: "Useful recent thread on off-campus housing pressure, first-year residence advice, and the warning that part-time work should not be the main survival plan.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "Reddit: Honest advice about Memorial and St. John's",
        url: "https://www.reddit.com/r/memorialuniversity/comments/1smqwdq/",
        type: "Community",
        note: "Recent discussion describing Memorial as good value, reasonably safe, and active enough socially, while still warning that campus jobs should be pursued early.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "Reddit: Part-time jobs in St. John's",
        url: "https://www.reddit.com/r/memorialuniversity/comments/di3r2f/",
        type: "Community",
        note: "Older but still useful thread showing the recurring pattern: entry-level jobs exist, but the city is small and students should expect competition.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Sheffield": {
    universityName: "University of Sheffield",
    title: "Student reality around Sheffield",
    summary:
      "Public student conversations make Sheffield look practical in exactly the way many Bangladesh-based applicants hope for: housing is usually described more clearly than in London, and the city still feels student-oriented, but students still need to plan accommodation format and total cost carefully.",
    highlights: [
      "Students often describe Sheffield accommodation as easier to reason about because university halls and private student housing are discussed in concrete, all-inclusive terms.",
      "The more affordable room types come up often in student advice, which reinforces Sheffield's balanced-value image for undergraduates and taught master's students.",
      "The practical lesson from community threads is not that Sheffield is cheap by default, but that the city feels more navigable when students compare halls, studios, and shared setups honestly before arrival.",
    ],
    sourceCards: [
      {
        label: "Reddit: Accommodation help for postgrad students in Sheffield",
        url: "https://www.reddit.com/r/universityofsheffield/comments/1l6rjzo/",
        type: "Community",
        note: "Useful student breakdown of university halls, private student accommodation, and the cost logic behind shared versus studio options.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "Reddit search for Sheffield international student jobs and housing",
        url: "https://www.reddit.com/search/?q=University%20of%20Sheffield%20international%20student%20part%20time%20housing",
        type: "Community",
        note: "Good follow-up search when the student wants more current room-by-room or city-by-city discussion before paying deposits.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Glasgow": {
    universityName: "University of Glasgow",
    title: "Student reality around Glasgow",
    summary:
      "Glasgow's student talk is strong on realism: students still like the city, but they repeatedly describe the part-time market as competitive and say applicants should not assume the job search will be quick just because Glasgow is a major student city.",
    highlights: [
      "Students say Glasgow has a lot of students chasing similar part-time roles, so competition matters even when jobs do exist.",
      "The more useful advice in public threads is tactical rather than dreamy: students mention tailored applications, local opportunity hubs, and persistence instead of promising easy work.",
      "The city still sounds livable and active, but the work conversation keeps coming back to effort, volume of applications, and not relying on part-time income to fix a weak budget.",
    ],
    sourceCards: [
      {
        label: "Reddit: Part-time jobs for University of Glasgow students",
        url: "https://www.reddit.com/r/GlasgowUni/comments/1jy1hrm/",
        type: "Community",
        note: "Recent thread where students describe Glasgow's part-time market as competitive and recommend a more persistent, targeted search approach.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "Reddit search for Glasgow housing and work threads",
        url: "https://www.reddit.com/search/?q=University%20of%20Glasgow%20international%20student%20housing%20part%20time%20work",
        type: "Community",
        note: "Helpful jump-off for more recent threads on rent pressure, accommodation, and work-search timing in Glasgow.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Adelaide": {
    universityName: "University of Adelaide",
    title: "Student reality around Adelaide",
    summary:
      "Adelaide's public student discussion tends to be honest rather than glamorous. Students like the city for being calmer than Sydney or Melbourne, but they still warn that part-time work and solo accommodation can be harder or more expensive than newcomers first hope.",
    highlights: [
      "Students regularly say shared accommodation is the more realistic entry route, especially for international students trying to keep weekly rent under control.",
      "Part-time work is described as available but not effortless, with referrals, hospitality, and flexible student jobs showing up more often than quick professional-track roles.",
      "The city comes across as gentler and more manageable than Australia's biggest metros, but the public discussion still pushes students to arrive with a real financial cushion.",
    ],
    sourceCards: [
      {
        label: "Reddit: Concerns from an international student coming to Adelaide",
        url: "https://www.reddit.com/r/Adelaide/comments/1nj8evz/",
        type: "Community",
        note: "Recent thread on rent expectations, shared housing, and the reality that referrals and persistence may matter in the part-time search.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "Reddit: Uni Adelaide part-time job advice",
        url: "https://www.reddit.com/r/UniAdelaide/comments/1jztg75/",
        type: "Community",
        note: "Direct student discussion on how difficult the job search can feel in Adelaide, especially for international students targeting IT-style work immediately.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "Reddit: On-campus role timing at Adelaide",
        url: "https://www.reddit.com/r/UniAdelaide/comments/1k7fkz2/",
        type: "Community",
        note: "Helpful thread showing that some on-campus opportunities exist, but often only after students are established in the university system.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "University of Waterloo": {
    universityName: "University of Waterloo",
    title: "Student reality around Waterloo",
    summary:
      "Waterloo's public student conversation is useful because it breaks the myth that a famous employability brand automatically means easy part-time money. Students regularly describe the local search as competitive and process-sensitive, especially for international students.",
    highlights: [
      "Students often say generic online applications perform poorly for entry-level roles and that in-person applications still matter for many retail or food-service jobs.",
      "Public discussion also shows that international students can struggle when they expect the local part-time market to work like the university's co-op system.",
      "The stronger Waterloo story remains degree and co-op signal, not a guarantee that off-campus part-time work will quickly cover living costs.",
    ],
    sourceCards: [
      {
        label: "Reddit: Why is it so hard to find a part-time job as an international student?",
        url: "https://www.reddit.com/r/uwaterloo/comments/f2ujnt/",
        type: "Community",
        note: "Classic Waterloo thread describing how difficult entry-level part-time work can feel and why in-person applications often outperform generic online submissions.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "Reddit: How easy is it to find part-time work in Waterloo?",
        url: "https://www.reddit.com/r/uwaterloo/comments/okx7ay/",
        type: "Community",
        note: "Useful graduate-student discussion pointing toward restaurants, food services, and graduate-association roles rather than assuming easy job access.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
  "Umea University": {
    universityName: "Umea University",
    title: "Student reality around Umea",
    summary:
      "Umea's public student discussions sound reassuring in one sense and demanding in another. Students usually describe it as a supportive, positive university city with relatively workable student housing, but they are much more cautious about part-time jobs, especially without Swedish.",
    highlights: [
      "Students frequently describe Umea as a calmer, community-driven study city with a positive international atmosphere.",
      "Housing is often described as more manageable than in bigger Swedish cities, especially if the student is open to corridor-style accommodation and uses the main student-housing channels early.",
      "The repeated warning is work: students say part-time jobs exist, but Swedish-language limits, weak labor demand, and reliance on local networks can make the search slow or uncertain.",
    ],
    sourceCards: [
      {
        label: "Reddit: Enquiry about Umea University and Umea",
        url: "https://www.reddit.com/r/umea/comments/1ppkgip/",
        type: "Community",
        note: "Recent discussion balancing a positive university-city experience against realistic warnings about the Swedish job market and the value of corridor housing.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "Reddit: Indian student moving to Umea this summer",
        url: "https://www.reddit.com/r/umea/comments/1qsvofs/",
        type: "Community",
        note: "Helpful thread on student housing channels like Bostaden and the recurring advice to start accommodation planning early.",
        lastVerifiedAt: snapshotDate,
      },
    ],
  },
};

export function getUniversityCommunityInsight(universityName: string) {
  return universityCommunityInsights[universityName];
}
