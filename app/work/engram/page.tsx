import CaseStudyPage, { type CaseStudy } from "../case-study";

const engram: CaseStudy = {
  id: "001",
  title: "ENGRAM",
  deck: "A shared, visual memory for software projects built with AI agents, so switching tools never means starting from zero.",
  year: "2026",
  role: "FULL-STACK ENGINEER",
  status: "V0.5 / EVOLVING",
  stack: "NEXT.JS, SUPABASE, THREE.JS, CLAUDE / GPT",
  heroImage: "/assets/work/engram-overview.webp",
  imageBackground: "#070707",
  gallery: [
    {
      src: "/assets/work/engram-brain.webp",
      alt: "Engram's 3D Brain view showing connected sessions, decisions, features, gotchas, and open items",
    },
    {
      src: "/assets/work/engram-capabilities.webp",
      alt: "Engram capabilities: memory that writes itself, a Brain you can touch, and live capture from any agent",
    },
  ],
  sections: [
    {
      id: "001",
      label: "THE PROBLEM",
      title: "AI AGENTS BUILD FAST. THE REASONS GET LOST.",
      body: "What you work out with one AI tool stays trapped in its chat history. Open another and you explain everything again, while the new agent undoes old decisions or retries ideas that already failed. Engram gives each project one memory that connected tools share.",
      points: [
        "Context that is not tied to a single tool",
        "Rejected options saved alongside decisions",
        "Lessons from painful fixes written down",
        "Plain English for non-technical founders",
      ],
    },
    {
      id: "002",
      label: "THE SYSTEM",
      title: "A BRAIN THAT BUILDS ITSELF FROM YOUR HISTORY.",
      body: "Paste a GitHub repository and Engram reads its latest 200 commits, groups them into work sessions, and uses Claude or GPT to turn them into readable memories. A project does not need to have used Engram from day one.",
      points: [
        "Sessions, decisions, features, gotchas, and open items",
        "Re-sync without losing agent reports",
        "Private access token for every project",
        "Simpler summaries when no AI key is present",
      ],
    },
    {
      id: "003",
      label: "THE INTERFACE",
      title: "MEMORY YOU CAN SEE, ROTATE, AND QUESTION.",
      body: "Memories form a glowing 3D network. Rotate it, drag the points, and click any of them to read the story behind it. The same memory can also be read as a 2D graph, a timeline, a decision log, or a list of open items.",
      points: [
        "Interactive 3D and 2D graph views",
        "Timeline and decision log",
        "Keyword search across every memory",
        "Questions answered from the project's own memory",
      ],
    },
    {
      id: "004",
      label: "THE LOOP",
      title: "AGENTS READ BEFORE THEY START AND REPORT WHEN THEY FINISH.",
      body: "One snippet in an agent's instructions file connects it to the Brain. It loads context at the start of a session and writes back what it did at the end. When a tool is not connected, Engram prepares a handoff summary to copy or download.",
      points: [
        "Claude Code, Codex, Cursor, and Windsurf",
        "Works with agents that can make a web request",
        "Handoff summaries shaped for the next tool",
        "Downloadable as ENGRAM.md",
      ],
    },
    {
      id: "005",
      label: "RESULT",
      title: "ONE MEMORY THAT BELONGS TO THE PROJECT, NOT THE TOOL.",
      body: "Engram records what was done and why, shows it visually, and hands it to whichever AI tool comes next. It runs with private hosted accounts, or locally with no account at all.",
      points: [],
    },
  ],
  next: {
    title: "SEO BRAIN",
    href: "/work/seo-brain",
  },
};

export default function EngramPage() {
  return <CaseStudyPage project={engram} />;
}
