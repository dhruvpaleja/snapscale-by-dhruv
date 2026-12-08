// The Snapscale Show on YouTube, read 8 Dec 2026 (channel UCLRLvYQ0ZvJCwEPyoi3eoEQ).
// Episode titles, dates, guests, views and chapter times come from YouTube. Hooks are Dhruv's writing, built from each chapter title.

export const FACTS = {
  episodesSinceSep: 6, // long episodes posted 17 Sep - 25 Nov 2026
  shortsSinceSep: 4, // Shorts posted 18 Sep - 4 Dec 2026
  chapters: 15, // chapters (after the intro) in the three newest episodes
};

export const EPISODES = [
  {
    id: "WftPHofQUpk",
    short: "Oral surgeons",
    title: "How Oral Surgeons Can Grow Without Burning Out",
    date: "25 Nov",
    views: 31,
    guest: "Shari Roth",
    role: "Oral Surgery Staffing Partners",
    color: "#ff604b",
    clips: [
      { t: 360, chapter: "The Financial Risk of Relying on One Surgeon", hook: "What happens to your practice if your only surgeon can’t work tomorrow?" },
      { t: 780, chapter: "Independent Contractors vs. Full-Time Associates", hook: "You don’t need a full-time associate to grow." },
      { t: 1200, chapter: "Planning Your Practice Exit Before Retirement", hook: "Plan your exit years before you retire." },
      { t: 1680, chapter: "Attracting Surgeons and Building the Right Team", hook: "How to make great surgeons want to work with you" },
      { t: 2220, chapter: "Why Waiting Is the Most Expensive Strategy", hook: "Waiting is the most expensive plan you have." },
    ],
  },
  {
    id: "x23rMv7QOZM",
    short: "Hiring PTs",
    title: "How to Find Great Physical Therapists for Your PT Clinic",
    date: "11 Nov",
    views: 40,
    guest: "Brian Weidner",
    role: "President, Career Tree Network",
    color: "#8675f0",
    clips: [
      { t: 300, chapter: "Are PT Clinics Losing the Talent They Need?", hook: "Your next great PT isn’t looking for a job." },
      { t: 660, chapter: "What Makes a Job Offer Stand Out?", hook: "What makes a great PT say yes to your offer?" },
      { t: 1020, chapter: "Stop Treating Job Ads Like Job Descriptions", hook: "Your job ad reads like a job description. That’s the problem." },
      { t: 1440, chapter: "Build Relationships Before You Need to Hire", hook: "Start recruiting before you need anyone." },
      { t: 1920, chapter: "Recruiting Is About People, Not Just Positions", hook: "Hire people, not positions." },
    ],
  },
  {
    id: "ceZ38qG80KI",
    short: "Panic-posting",
    title: "Stop Panic-Posting: What Healthcare Marketing Actually Requires",
    date: "30 Oct",
    views: 44,
    guest: "Kristina Hall",
    role: "Healthcare social media",
    color: "#2bb5a0",
    clips: [
      { t: 300, chapter: "Stop Scaring People Into Becoming Patients", hook: "Stop scaring people into becoming patients." },
      { t: 660, chapter: "From Panic-Posting to Purposeful Content", hook: "Posting every day is not a marketing plan." },
      { t: 1020, chapter: "Build a Content System That Works", hook: "The simple content system every clinic needs" },
      { t: 1440, chapter: "Connect Marketing to Real Business Results", hook: "Likes don’t book patients. Track this instead." },
      { t: 1980, chapter: "Start Before You’re Ready", hook: "Waiting to feel ready? Start before you are." },
    ],
  },
];

// Recent Shorts on the channel (titles and dates from YouTube, 8 Dec 2026)
export const RECENT_SHORTS = [
  { d: "4 Dec", t: "Why snapscale isn't your typical virtual staffing" },
  { d: "23 Oct", t: "The 3 LinkedIn headline mistakes costing you clients" },
  { d: "16 Oct", t: "Why great care isn't enough to keep your patients" },
  { d: "18 Sep", t: "The 3 things every team meeting needs" },
];
