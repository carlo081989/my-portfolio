export type TitledText = {
  title: string;
  body: string;
};

export type Journey = {
  title: string;
  paragraphs: string[];
  points?: string[];
};

export const havenCaseStudy = {
  title: "Haven",
  publicName: "Publicly branded as Discovery Haven",
  description:
    "A map-first guide to the places, gatherings, and communities in Metro Manila where you might feel you belong.",
  status: "In active development",
  statusNote:
    "On this page, “implemented” means a feature is built in the project’s repository. It does not mean the feature is live for the public.",

  // Set this once the role is confirmed. While it is null, the page shows a marked placeholder.
  role: null as string | null,
  rolePlaceholder: "To confirm: creator’s role and contribution",

  facts: [
    { label: "Product", value: "Mobile app and web administration" },
    { label: "Rooted in", value: "Metro Manila" },
    { label: "Stage", value: "Active development and release preparation" }
  ],

  overview: {
    question: "Where could I go that feels right for me?",
    paragraphs: [
      "A listing can tell you when something starts and how to get there. It rarely tells you how many people will be in the room, whether anyone else is coming alone, or what you will be expected to do. For many people, those details decide whether they go at all.",
      "Haven is a location-based discovery and community platform built around that decision. It puts places, practical context, and taking part ahead of follower counts and endless scrolling, so that time in the app leads to something in the real world.",
      "It is meant for locals and newcomers looking for somewhere to go, and for the event hosts, community leaders, and place operators who bring people together. The product is rooted in Metro Manila, with a concept and visual identity designed so they could extend to other cities."
    ],
    ecosystem: [
      {
        title: "Places",
        body: "Physical locations worth discovering, including those with no upcoming event."
      },
      {
        title: "Events",
        body: "Time-bound gatherings that can connect people to a place, a community, or both."
      },
      {
        title: "Tribes",
        body: "Ongoing communities formed around taking part in something together."
      }
    ] satisfies TitledText[]
  },

  experienceIntro:
    "These are the main things a person, a host, or an operator can do with what has been implemented so far.",
  journeys: [
    {
      title: "Find a place",
      paragraphs: [
        "Discovery starts on a map, with a curated list for people who would rather browse. Place cards and location context help someone judge whether a spot is worth the trip.",
        "The app handles location permission explicitly and falls back to Metro Manila when a location is not available. Keeping a person’s precise location private is a focus of the design."
      ]
    },
    {
      title: "Decide whether to go",
      paragraphs: [
        "Every event can carry a “What to expect” section written by its host. It answers the questions people often hesitate to ask:"
      ],
      points: [
        "What the format is",
        "Roughly how many people to expect",
        "What the energy is like",
        "How comfortable it is to arrive alone",
        "How much participation is involved",
        "What first-timers should know"
      ]
    },
    {
      title: "Take part",
      paragraphs: [
        "People can RSVP, check in with QR support, and follow an event through its attendance flow. Participants can also share event files and comments, with access controls, file validation, and moderation. That shared space expires when the event ends.",
        "Hosts create events, post announcements, and see attendee information. They can share an event through a link they can revoke, and the link still respects the event’s visibility settings."
      ]
    },
    {
      title: "Stay connected",
      paragraphs: [
        "Tribes give people a reason to meet again. Friendships, private chat, and notifications support those ties, and profiles show different information depending on the context in which they are viewed.",
        "Places have community posts of their own, open to participants who have checked in. Those posts come with reporting, staff moderation, and limits on how long content is kept."
      ]
    },
    {
      title: "Earn and play",
      paragraphs: [
        "Haven includes event-related rewards, with records scoped to their context and a settlement step for organizers. It also includes games and interactive experiences. Some games and check-in routes do not have a completed reward system yet."
      ]
    },
    {
      title: "Feel safe",
      paragraphs: [
        "Reporting and blocking are available across the relevant social areas of the app. Behind them are moderation workflows for review, content removal, warnings, account restrictions, and appeals. Account deletion and public legal, support, and reporting pages are part of the product too."
      ]
    },
    {
      title: "Run a place",
      paragraphs: [
        "Operators work in a separate web administration application. Enterprise settings cover brand identity, booking policies, staff invitations, and an audit log they can explore.",
        "Haven Ops adds branch-oriented screens for inventory, suppliers, scheduling, and sales-related work. A supplier’s page brings together linked inventory, low-stock indicators, recent orders, and a Quick Order flow."
      ]
    }
  ] satisfies Journey[],

  design: {
    intro:
      "The implemented design direction is called City Host. It pairs the clarity of a modern city guide with the warmth of someone glad you came. Each part of it has a practical job: helping people find their way, sense the atmosphere, and feel confident before they join in.",
    principles: [
      {
        title: "A brand that opens the door",
        body: "The mark combines an open threshold with a location pin, so arrival and welcome read as one idea. An editorial wordmark gives it the voice of a guide. Color, typography, spacing, and motion follow one considered system."
      },
      {
        title: "The map comes first",
        body: "Starting from a map keeps attention on where things are and what is around them. The map styling is restrained so that places stand out from the streets, and the curated list offers another way in."
      },
      {
        title: "Social clarity",
        body: "People should know enough about a gathering to decide whether they would be comfortable there. That is why the host’s description of format, group size, and solo arrival is a structured part of the event."
      }
    ] satisfies TitledText[]
  },

  engineering: {
    intro:
      "Haven has two applications that share one backend. The mobile app and the web administration tool are both built with Flutter. Behind them, Firebase provides sign-in, data, and file storage, while backend functions written in TypeScript handle the decisions that should not be left to a person’s device.",
    layers: [
      {
        title: "What people use",
        items: ["Mobile app", "Web administration"]
      },
      {
        title: "What checks each request",
        items: ["Sign-in", "Security rules", "Trusted backend functions"]
      },
      {
        title: "What sits behind it",
        items: ["Database", "File storage", "Push notifications"]
      }
    ],
    concerns: [
      {
        title: "Authorization on the server",
        body: "Sensitive actions are checked by the backend. Hiding a button in the app is not treated as protection."
      },
      {
        title: "Privacy-aware data access",
        body: "Private content sits behind access controls, and what a profile reveals depends on the context in which it is viewed."
      },
      {
        title: "Auditability",
        body: "Enterprise administrators can explore an audit log, so changes can be traced after the fact."
      },
      {
        title: "Event and reward integrity",
        body: "Attendance and rewards affect each other, so both are handled as trusted records. Strengthening that link is part of the current work."
      }
    ] satisfies TitledText[],
    validation:
      "Automated validation is part of the project: Flutter tests, backend tests, Firebase emulator tests, security-rule tests, and GitHub Actions workflows. Deployment, environment configuration, and data migrations are tracked separately from the code, because merging a feature and safely releasing it are different jobs.",
    stack: [
      {
        title: "Applications",
        items: ["Flutter", "Dart", "Riverpod", "Flutter navigation tools"]
      },
      {
        title: "Backend",
        items: ["TypeScript", "Cloud Functions", "Cloud Firestore", "Firebase Authentication", "Cloud Storage"]
      },
      {
        title: "Platform services",
        items: ["Cloud Messaging", "App Check", "Analytics", "Performance Monitoring"]
      },
      {
        title: "Device and discovery",
        items: ["Google Maps", "Location services", "QR scanning", "Media handling", "Deep links"]
      },
      {
        title: "Validation",
        items: ["Flutter tests", "Backend tests", "Firebase emulator", "Security-rule tests", "GitHub Actions"]
      }
    ]
  },

  progress: {
    intro:
      "Haven is a substantial product with consumer and enterprise sides, now in active development and release preparation. Its status falls into three groups.",
    groups: [
      {
        title: "Implemented in the repository",
        body: "The implementation plan records these areas as implemented, alongside the experience described above. Production rollout is tracked separately.",
        items: [
          "Collaborative event files",
          "Announcement sharing",
          "Place community",
          "Supplier details",
          "Enterprise settings",
          "Reward-code cleanup"
        ]
      },
      {
        title: "Active work",
        body: "These areas are being developed or prepared for rollout. They are not yet a verified, completed release.",
        items: [
          "Event attendance and reward integrity",
          "Post-event checkout",
          "Notification handling",
          "Announcement-photo privacy"
        ]
      },
      {
        title: "To confirm before release",
        body: "Preparation for public iOS and Android distribution covers legal and support pages, account deletion, moderation, signing, platform configuration, and store materials. The items listed here remain to be confirmed.",
        items: [
          "Owner-provided configuration",
          "Deployment steps and applicable data migrations",
          "Checks on physical devices",
          "Store submission"
        ]
      }
    ],
    notes: [
      {
        title: "About AI",
        body: "The repository contains an AI foundation that is switched off by default. It includes consent, conversation storage scoped to its owner, safeguards, usage limits, and a fake provider for internal testing. No live model provider is connected, so AI is not an available feature."
      },
      {
        title: "About production",
        body: "An inventory in December 2026 confirmed that a production environment contained application data. It did not establish which versions are deployed, whether the product is publicly available, or how many people use it, so this case study makes no claims about those."
      }
    ] satisfies TitledText[]
  },

  roadmap: {
    intro: "The roadmap shows direction and priority. It is not a delivery schedule.",
    phases: [
      {
        title: "Near term",
        items: [
          "Complete and verify production rollout, environment configuration, applicable data migrations, and release-readiness requirements.",
          "Keep testing on physical devices: authentication, notifications, links, location, media, and permissions.",
          "Finish verification and rollout preparation for participation, checkout, reward integrity, and photo privacy."
        ]
      },
      {
        title: "Product expansion",
        items: [
          "Extend rewards, including per-user and per-place rewards for enterprise check-ins.",
          "Define how rewards work for games and AR experiences that people enter directly, outside a reception check-in.",
          "Bring back Explore when its AR experience is ready.",
          "Build Zen Glide, an experience deferred from earlier work.",
          "Deepen the links between places, events, Tribes, hosts, and enterprise operators."
        ]
      },
      {
        title: "Longer-term exploration",
        items: [
          "Evaluate whether the disabled AI foundation should become a feature, and how. That depends on provider integration, privacy decisions, safety review, testing, and deployment approval."
        ]
      }
    ]
  },

  closing:
    "Haven brings discovery, community, and day-to-day operations into one product, and treats comfort and trust as things to design and engineer for. Its effect on how people find their place in a city has yet to be measured. What exists today is a considered foundation for finding out, first in Metro Manila and perhaps later in other cities."
};
