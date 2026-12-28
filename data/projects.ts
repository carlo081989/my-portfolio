export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  whatIDid: string;
  techStack: string[];
  keyFeatures: string[];
  status: string;
  statusTone: "published" | "development" | "experimental";
  statusHref?: string;
  ctaHref: string;
  visualLabel: string;
  accentClassName: string;
  previewMode: "mobile" | "concept" | "workflow";
  previewImage?: string;
  previewAlt?: string;
};

export const featuredProjects: Project[] = [
  {
    slug: "sungay",
    title: "Sungay",
    tagline: "From vibe to real connection.",
    summary:
      "A location-based social app for adults to discover people nearby and move step by step from a first hello to meeting in person.",
    whatIDid:
      "Solo developer and product owner: product design, mobile app, backend, web, release, and store compliance.",
    techStack: ["Flutter", "Firebase", "Firestore", "Cloud Functions", "Google Maps"],
    keyFeatures: [
      "Nearby and travel discovery with filters",
      "Connections that unlock in steps",
      "Meetups confirmed by QR code and location",
      "Photo and video screening, reporting, and blocking"
    ],
    status: "Published on Google Play",
    statusTone: "published",
    statusHref: "https://play.google.com/store/apps/details?id=ph.cpdigitalworks.sungay",
    ctaHref: "/case-studies/sungay",
    visualLabel: "Nearby profiles, presence signal, and live interaction flows.",
    accentClassName:
      "from-teal-400/18 via-cyan-400/8 to-transparent",
    previewMode: "mobile",
    previewAlt: "Illustration of Sungay: people shown nearby on a map beside a profile card"
  },
  {
    slug: "haven",
    title: "Haven",
    tagline:
      "Map-first guide to places, gatherings, and communities where people feel they belong.",
    summary:
      "A location-based discovery and community platform rooted in Metro Manila, publicly branded as Discovery Haven. It connects places, events, and ongoing communities called Tribes.",
    whatIDid:
      "Designed system architecture, user flows, and multi-layer product concept spanning mobile, web, and physical venue integration.",
    techStack: ["Flutter", "Firebase", "TypeScript", "Cloud Functions", "Google Maps", "Figma"],
    keyFeatures: [
      "Map-first place discovery with a curated list",
      "Host-written “What to expect” details for events",
      "RSVP and QR-supported check-in",
      "Web administration for enterprise and operations"
    ],
    status: "In development",
    statusTone: "development",
    statusHref: "https://cpontill-security-system.web.app",
    ctaHref: "/case-studies/haven",
    visualLabel: "Places, events, and Tribes, with tools for hosts and operators.",
    accentClassName:
      "from-sky-400/16 via-teal-400/7 to-transparent",
    previewMode: "concept",
    previewAlt:
      "Illustration of Haven: a map with place, event, and Tribe pins beside an event’s What to expect details"
  },
  {
    slug: "ai-agent-system",
    title: "AI Agent System",
    tagline:
      "Automation and content workflow system powered by coordinated AI agents.",
    summary:
      "A system of AI-powered agents designed to automate workflows such as content generation, messaging, and task execution.",
    whatIDid:
      "Designed architecture and workflows for autonomous or semi-autonomous agents capable of generating and executing tasks.",
    techStack: ["Node.js", "TypeScript", "AI APIs", "Local automation logic"],
    keyFeatures: [
      "Multi-agent coordination",
      "Content generation workflows",
      "Automation pipelines",
      "Integration-ready architecture"
    ],
    status: "Prototype / experimental",
    statusTone: "experimental",
    ctaHref: "#contact",
    visualLabel: "Agent handoffs, queued tasks, and integration-ready workflows.",
    accentClassName:
      "from-emerald-300/16 via-slate-300/8 to-transparent",
    previewMode: "workflow",
    previewAlt:
      "Diagram of the AI agent system: a planner splits a request into content, messaging, and task work, then combines the result"
  }
];
