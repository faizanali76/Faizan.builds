import CaseStudyPage, { type CaseStudy } from "../case-study";

const seoBrain: CaseStudy = {
  id: "002",
  title: "SEO BRAIN",
  deck: "A search strategist in a chat window that shows who said what, when, and on what kind of evidence.",
  year: "2026",
  role: "FULL-STACK / AI ENGINEER",
  status: "WORKING PRODUCT",
  stack: "PYTHON, FASTAPI, QDRANT, NEXT.JS, SUPABASE",
  heroImage: "/assets/work/seo-brain-chat.webp",
  imageBackground: "#191919",
  gallery: [
    {
      src: "/assets/work/seo-brain-answer.webp",
      alt: "SEO Brain answer with an exportable document, an uncited-figure warning, and four named sources",
    },
  ],
  sections: [
    {
      id: "001",
      label: "THE PROBLEM",
      title: "A RECOMMENDATION HAS TO SURVIVE “WHERE DID YOU GET THAT?”",
      body: "Useful search knowledge is scattered across newsletters, posts, and linked pages. It goes stale quickly, and a measured study looks much like a guess. General AI assistants can reason about SEO, but they do not cite it reliably.",
      points: [
        "Answers backed by a private practitioner library",
        "Numbered citations that open the source passage",
        "Author, date, and link on every source",
        "Disagreement surfaced instead of blended",
      ],
    },
    {
      id: "002",
      label: "THE LIBRARY",
      title: "14,297 DOCUMENTS REVIEWED. 9,435 KEPT.",
      body: "The ingestion pipeline filters out short, empty, duplicate, and promotional items, then splits the rest into 12,533 searchable passages. Reshared posts are credited to the person who wrote them, which gives the library about 810 distinct authors.",
      points: [
        "Seven practitioners as the core roster",
        "Newsletters, LinkedIn archives, and linked pages",
        "Original authors credited on reshared posts",
        "Approximate dates marked as approximate",
      ],
    },
    {
      id: "003",
      label: "THE JUDGMENT CALL",
      title: "NOT ALL EVIDENCE DESERVES THE SAME WEIGHT.",
      body: "Every passage is automatically labelled as a measured result, practitioner method, hypothesis, opinion, or promotion, and stronger evidence ranks higher. Older material loses weight too, faster for AI search than for technical fundamentals.",
      points: [
        "Hybrid dense and keyword retrieval",
        "Evidence-graded ranking",
        "Freshness that decays by topic",
        "Live web results kept separate from the library",
      ],
    },
    {
      id: "004",
      label: "TRUST",
      title: "THE ANSWER IS CHECKED AFTER IT IS WRITTEN.",
      body: "A citation that does not match a retrieved passage is not shown as a source, and the reader is warned. The same happens when a figure is attributed to someone without a citation. A small internal test in September 2026 scored 100% on citation validity and 89.8% on figures traceable to a source.",
      points: [
        "Unmatched citations removed",
        "Warnings on uncited figures",
        "Clear about data it cannot see",
        "Early test results, treated as a starting point",
      ],
    },
    {
      id: "005",
      label: "RESULT",
      title: "ADVICE TO ACT ON, WITH A TRAIL TO SHOW A CLIENT.",
      body: "SEO Brain turns answers into checklists, briefs, and client emails that export to PDF or Markdown. Projects keep each client's chats and instructions together, and three depth settings show their approximate cost.",
      points: [],
    },
  ],
  next: {
    title: "CONTENT FUNNEL",
    href: "/work/content-funnel",
  },
};

export default function SeoBrainPage() {
  return <CaseStudyPage project={seoBrain} />;
}
