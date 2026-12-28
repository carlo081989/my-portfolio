export const siteConfig = {
  name: "Carlo Pontillas",
  title: "Product-Focused Software Engineer",
  description:
    "Software engineer focused on mobile apps, backend systems, and AI-assisted workflows. Carlo turns ideas into usable products end to end.",
  resumeHref: "/resume/cpontill_resume.pdf",
  emailHref: "mailto:caloypontillas@yahoo.com",
  socialLinks: [
    {
      label: "GitHub",
      href: "https://github.com/carlo081989"
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/carlo-pontillas-a56a6822/"
    },
    {
      label: "Email",
      href: "mailto:caloypontillas@yahoo.com"
    }
  ]
} as const;

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Case Study", href: "/#case-study" },
  { label: "Contact", href: "/#contact" }
] as const;

export const heroChips = [
  "Flutter + Firebase",
  "Product Builder",
  "AI Workflows",
  "Published App"
] as const;

export const heroMetrics = [
  {
    value: "01",
    label: "Published app",
    detail: "From concept and product design to launch."
  },
  {
    value: "02",
    label: "Systems shipped",
    detail: "Mobile frontends, backend logic, and product flows."
  },
  {
    value: "03",
    label: "AI-assisted ops",
    detail: "Workflow prototypes designed for leverage and speed."
  }
] as const;

export const proofItems = [
  "Flutter + Firebase Engineer",
  "End-to-End Product Builder",
  "AI Workflow Prototyper",
  "Play Store Published App",
  "Backend + Frontend + UX"
] as const;

export const aboutFocusAreas = [
  {
    title: "Product Thinking",
    body: "Turning ambiguous ideas into focused user value, sharp priorities, and buildable scope."
  },
  {
    title: "Mobile Engineering",
    body: "Shipping polished Flutter experiences with strong performance, UX clarity, and release readiness."
  },
  {
    title: "Backend Systems",
    body: "Designing real-time data models, secure auth flows, cloud logic, and scalable integrations."
  },
  {
    title: "AI Automation",
    body: "Exploring agent-driven workflows that reduce manual execution and improve operating leverage."
  }
] as const;

export const skillGroups = [
  {
    title: "Engineering",
    description: "Production-minded application and platform work.",
    items: [
      "Flutter (Mobile + Web)",
      "Dart",
      "Firebase (Auth, Firestore, Storage)",
      "Cloud Functions (TypeScript)",
      "Node.js",
      "REST APIs",
      "Real-time systems",
      "Authentication & security rules"
    ]
  },
  {
    title: "Product & UX",
    description: "Clarity in scope, interaction design, and product structure.",
    items: [
      "Product design",
      "MVP scoping",
      "UX flows",
      "Feature architecture",
      "User-centered thinking"
    ]
  },
  {
    title: "AI & Automation",
    description: "Practical experimentation where software meets workflow leverage.",
    items: [
      "AI-assisted workflows",
      "Prompt engineering",
      "Automation systems",
      "Local AI agents (concept + implementation)"
    ]
  },
  {
    title: "Tools",
    description: "Daily workflow and delivery stack.",
    items: ["GitHub", "VS Code", "Figma", "Postman", "Google Cloud"]
  }
] as const;

export const processSteps = [
  "Identify the real user problem",
  "Define a focused MVP",
  "Design the system architecture",
  "Build fast with a clean foundation",
  "Iterate based on real use"
] as const;

export const selectedWins = [
  "Built and published a production mobile app",
  "Designed full product systems from scratch",
  "Developed both frontend and backend architecture",
  "Created AI-assisted workflows and automation concepts",
  "Delivered complete product pipelines independently"
] as const;

export const contactLinks = [
  {
    label: "Email Me",
    href: "mailto:caloypontillas@yahoo.com",
    variant: "primary" as const
  },
  {
    label: "GitHub",
    href: "https://github.com/carlo081989",
    variant: "secondary" as const
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/carlo-pontillas-a56a6822/",
    variant: "secondary" as const
  },
  {
    label: "Resume",
    href: "/resume/cpontill_resume.pdf",
    variant: "ghost" as const,
    download: true
  }
] as const;
