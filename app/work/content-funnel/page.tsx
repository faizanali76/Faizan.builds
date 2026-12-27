import CaseStudyPage, { type CaseStudy } from "../case-study";

const contentFunnel: CaseStudy = {
  id: "003",
  title: "CONTENT FUNNEL",
  deck: "One topic in. A researched, reviewed, and measured article out, with every step open to inspection.",
  year: "2026",
  role: "FULL-STACK / AI ENGINEER",
  status: "WORKING PRODUCT",
  stack: "NEXT.JS, PRISMA, POSTGRESQL, SUPABASE, AI",
  heroImage: "/assets/work/content-funnel-overview.webp",
  imageBackground: "#f7f7f2",
  gallery: [
    {
      src: "/assets/work/content-funnel-stages.webp",
      alt: "Content Funnel's six stages: research, brief, draft, four independent reviews, scorecard, and publish",
    },
  ],
  sections: [
    {
      id: "001",
      label: "THE PROBLEM",
      title: "ONE-PROMPT ARTICLES ARE FAST AND HARD TO TRUST.",
      body: "Ask an AI for an article and it can invent statistics, skip instructions without saying so, and approve its own work. Content Funnel replaces the single prompt with a visible process built for search results, answer engines, and AI citations.",
      points: [
        "Written from collected research",
        "Unsupported figures removed automatically",
        "Every instruction tracked as a checklist item",
        "SEO, AEO, and GEO treated as separate goals",
      ],
    },
    {
      id: "002",
      label: "THE PIPELINE",
      title: "RESEARCH FIRST. THEN A BRIEF. THEN A DRAFT.",
      body: "Plain-English instructions become a specification. Live sources and real keyword data feed a strategist step that sets the intent, angle, and outline before the writer starts. A full run typically takes about 2.5 to 7 minutes, and each stage is visible as it happens.",
      points: [
        "Country, region, and industry targeting",
        "Required and blocked sources",
        "Search volume, difficulty, and intent data",
        "Guidance from 8,930 practitioner passages",
      ],
    },
    {
      id: "003",
      label: "THE HARD PART",
      title: "A REVIEW LOOP DESIGNED TO FINISH.",
      body: "AI reviewers can keep finding new complaints forever. Here, only the first round can raise issues. Later rounds check whether those issues were fixed, so the list can only shrink. The loop stops after five rounds at most, and anything unresolved stays visible.",
      points: [
        "Four independent reviewers",
        "Targeted fixes instead of full rewrites",
        "Predictable time and cost",
        "Open issues never marked as fixed",
      ],
    },
    {
      id: "004",
      label: "MEASUREMENT",
      title: "SCORES ARE CALCULATED, NOT GUESSED.",
      body: "No AI grades the article. More than 20 metrics each show their evidence and how to improve them, and the same text and research always produce the same score. Anything that cannot be measured is shown as not measured, with the reason.",
      points: [
        "Separate SEO, AEO, and GEO scores",
        "Weighted by the user's priorities",
        "Scores that update while editing",
        "Met, partial, not met, or your call",
      ],
    },
    {
      id: "005",
      label: "RESULT",
      title: "A STRONG DRAFT, WITH THE RECEIPTS.",
      body: "The finished article goes to the user's own WordPress site, always as a draft. Sources, brief, reviewer findings, scores, and cost stay attached to the run, and a person makes the final decision to publish.",
      points: [],
    },
  ],
  next: {
    title: "OUTPOST",
    href: "/work/outpost",
  },
};

export default function ContentFunnelPage() {
  return <CaseStudyPage project={contentFunnel} />;
}
