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
    tagline: "Location-based social discovery app built for real-world connection.",
    summary:
      "A location-based social discovery app designed to facilitate real-world connections between users.",
    whatIDid:
      "Led end-to-end development—from concept, UX design, and mobile implementation to backend architecture and store deployment.",
    techStack: ["Flutter", "Firebase", "Firestore", "Cloud Functions", "Google Maps"],
    keyFeatures: [
      "Location-based user discovery",
      "Profile and interaction system",
      "Real-time backend integration",
      "Event and presence mechanics",
      "Store-ready UI and branding"
    ],
    status: "Published on Google Play",
    statusTone: "published",
    statusHref: "https://sungay-production.web.app",
    ctaHref: "#case-study",
    visualLabel: "Nearby profiles, presence signal, and live interaction flows.",
    accentClassName:
      "from-teal-400/18 via-cyan-400/8 to-transparent",
    previewMode: "mobile",
    previewAlt: "Sungay app preview"
  },
  {
    slug: "haven",
    title: "Haven",
    tagline:
      "Social + wellness platform designed around presence, events, and venue experience.",
    summary:
      "A hybrid platform combining events, physical spaces, and digital interaction designed to encourage meaningful, real-world connection.",
    whatIDid:
      "Designed system architecture, user flows, and multi-layer product concept spanning mobile, web, and physical venue integration.",
    techStack: ["Flutter", "Firebase", "Web App Architecture", "Figma"],
    keyFeatures: [
      "Event-based interaction system",
      "Check-ins and presence mechanics",
      "Venue-integrated experience design",
      "Calm UI system with themed overlays"
    ],
    status: "In development",
    statusTone: "development",
    statusHref: "https://cpontill-security-system.web.app",
    ctaHref: "#contact",
    visualLabel: "Events, check-ins, and venue-aware digital layers.",
    accentClassName:
      "from-sky-400/16 via-teal-400/7 to-transparent",
    previewMode: "concept",
    previewAlt: "Haven product concept preview"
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
    previewAlt: "AI agent system workflow preview"
  }
];

export const sungayCaseStudy = {
  title: "Case Study: Sungay",
  problem:
    "Most social platforms prioritize online interaction but fail to create meaningful real-world connections.",
  goal:
    "Build a mobile app that encourages users to discover and interact with people nearby in a natural and location-driven way.",
  constraints: [
    "Privacy and discretion requirements",
    "Real-time data handling",
    "Scalable backend structure",
    "Clean and intuitive UX"
  ],
  solution:
    "Designed and built a location-based system using Flutter and Firebase that enables users to:",
  solutionPoints: [
    "Discover nearby profiles",
    "Interact through structured flows",
    "Engage based on real-world presence"
  ],
  technicalDecisions: [
    "Firestore for real-time data sync",
    "Cloud Functions for backend logic",
    "Modular Flutter architecture for scalability",
    "Location services integration"
  ],
  outcome: [
    "Fully functional mobile app",
    "Published on Google Play",
    "Complete product lifecycle executed independently"
  ],
  learnings: [
    "Building for real-world behavior is different from building for screen engagement",
    "UX simplicity is critical for adoption",
    "Shipping matters more than perfection"
  ]
} as const;
