import CaseStudyPage, { type CaseStudy } from "../case-study";

const outpost: CaseStudy = {
  id: "004",
  title: "OUTPOST",
  deck: "A remote-job intelligence workspace that finds the roles worth acting on and explains every uncertain decision.",
  year: "2026",
  role: "SOLO FULL-STACK ENGINEER",
  status: "LIVE / EVOLVING",
  stack: "JAVA, SPRING BOOT, REACT, POSTGRESQL, AI",
  heroImage: "/assets/work/outpost-feed.webp",
  gallery: [
    {
      src: "/assets/work/outpost-review.webp",
      alt: "Outpost job review with Pakistan eligibility evidence and application controls",
    },
    {
      src: "/assets/work/outpost-analytics.webp",
      alt: "Outpost analytics showing applications, interviews, and offers",
    },
  ],
  sections: [
    {
      id: "001",
      label: "THE PROBLEM",
      title: "REMOTE DOES NOT ALWAYS MEAN OPEN TO PAKISTAN.",
      body: "A normal search meant opening several job boards, skipping senior or irrelevant roles, and discovering geographic restrictions only after reading each listing. I built Outpost to turn that repetitive search into one focused review queue.",
      points: [
        "Aggregate remote listings on a schedule",
        "Remove obvious seniority and stack mismatches early",
        "Surface Pakistan eligibility instead of hiding it",
        "Track every application in one pipeline",
      ],
    },
    {
      id: "002",
      label: "THE SYSTEM",
      title: "CHEAP RULES FIRST. DEEPER REASONING ONLY WHERE IT MATTERS.",
      body: "Outpost collects listings from remote-job sources and company career pages. A rule-based pass rejects obvious noise before an LLM reads the surviving descriptions for seniority, technology fit, and geographic eligibility.",
      points: [
        "14 automated sources, from job boards to search services",
        "Greenhouse, Lever, and Ashby discovery from application links",
        "Source-specific schedules and rate limits",
        "Needs-review queue for uncertain results",
      ],
    },
    {
      id: "003",
      label: "THE JUDGMENT CALL",
      title: "FAIL TOWARD ASKING, NOT CONFIDENTLY GUESSING.",
      body: "The hardest part was not ingestion or the dashboard. It was deciding whether a vague remote listing was genuinely open worldwide. The detail view exposes the evidence, the unknowns, and the reason a role needs a human decision.",
      points: [
        "Evidence-first eligibility assessment",
        "Explicit unknown and conflicting signals",
        "Manual confirm or reject decision",
        "Decisions feed future filter tuning",
      ],
    },
    {
      id: "004",
      label: "ARCHITECTURE",
      title: "A BACKEND DESIGNED TO KEEP GROWING.",
      body: "The backend uses Spring Boot, Spring Data JPA, Flyway, and PostgreSQL. Scheduled jobs pull each source on its own cadence, DeepSeek handles enrichment, and a separate React application consumes the REST API.",
      points: [
        "Flyway-managed schema changes",
        "Scheduled ingestion and enrichment jobs",
        "PostgreSQL hosted on Supabase",
        "React frontend with a REST API",
      ],
    },
    {
      id: "005",
      label: "RESULT",
      title: "ONE FEED, CLEARER DECISIONS, AND A SEARCH I CAN MEASURE.",
      body: "The finished workspace combines actionable listings, review decisions, application stages, notes, and a small analytics view. It is a personal production tool built and maintained solo, and it keeps evolving alongside the job search it supports.",
      points: [],
    },
  ],
  next: {
    title: "TX SUPER KIDS",
    href: "/work/tx-super-kids",
  },
};

export default function OutpostPage() {
  return <CaseStudyPage project={outpost} />;
}
