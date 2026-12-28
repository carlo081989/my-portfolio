export type Screenshot = {
  /** Path under /public, e.g. "/images/sungay/discovery.png". Leave unset until the file exists. */
  src?: string;
  label: string;
  alt: string;
};

export type JourneyStage = {
  title: string;
  body: string;
  screenshots?: Screenshot[];
};

export type Challenge = {
  title: string;
  problem: string;
  decision: string;
  result: string;
};

const playStoreHref = "https://play.google.com/store/apps/details?id=ph.cpdigitalworks.sungay";

/** Carlo's own answers. */
const learnings: string[] = [
  "In February I believed the product should cater only to a specific group of people. Opening the app to more users gave it more color and vibes.",
  "Next time, I would automate the App Store submission.",
  "Claude Code helped me design a production-ready app.",
  "Building for real-world behavior is different from building for screen engagement.",
  "UX simplicity is critical for adoption.",
  "Shipping matters more than perfection."
];

export const sungayCaseStudy = {
  title: "Sungay",
  tagline: "From vibe to real connection",
  description:
    "A social app for adults where two people go from a first hello to meeting in person, one step at a time.",
  summary:
    "Sungay helps people aged 18 and over discover others nearby. I designed and built the Flutter app, its Firebase backend, a web companion, and the marketing and legal website. The app is in English, Filipino, and Thai, with a first focus on the Philippines and Thailand.",
  playStoreHref,

  facts: [
    { label: "Role", value: "Solo developer and product owner" },
    { label: "Platforms", value: "iOS and Android, with a web companion" },
    { label: "Timeline", value: "February to December 2026" },
    { label: "Availability", value: "Live on Google Play. Not yet on the App Store." }
  ],

  idea: {
    paragraphs: [
      "Many social apps jump from a match straight to open chat. Sungay puts steps in between. Two people unlock each one together, and either can decline.",
      "A declined request can’t be sent again for 24 hours. People who are already together can become friends directly with a separate QR code."
    ],
    steps: [
      { title: "Discover", body: "Find someone in Public Place.", unlock: "Send a poke" },
      { title: "Vibe", body: "Trade stickers and questions in turns.", unlock: "At least 3 vibes each, then a request" },
      { title: "Connect", body: "Share short video moments.", unlock: "At least 3 videos each, then a request" },
      { title: "Meet up", body: "Plan it with a map and a meetup chat.", unlock: "Scan a QR code in person" },
      { title: "Confirm", body: "Become friends, with a permanent chat." }
    ] as { title: string; body: string; unlock?: string }[]
  },

  role: [
    "I’m the only developer and the product owner. My work covers product design, the mobile app, the backend, the web, releases, and store compliance.",
    "I built Sungay with AI-assisted development using Claude Code, and more than half of the commits are co-authored with it."
  ],

  journey: [
    {
      title: "See who is around",
      body: "Public Place shows people nearby, in a travel destination, or who viewed your profile. You can filter who you see, appear only to people who match your filters, show an approximate distance, or go incognito.",
      screenshots: [
        { label: "Discovery grid", alt: "Sungay’s Public Place screen with a grid of people nearby" }
      ]
    },
    {
      title: "Get a sense of someone",
      body: "Profiles carry photos, testimonials, posts, and short videos. People can choose woman, man, nonbinary, self-described, or prefer not to say. The app never infers identity from other data.",
      screenshots: [
        {
          src: "/images/sungay/profile.webp",
          label: "Profile",
          alt: "A Sungay profile with an edge-to-edge photo, face blurred, above activity, distance, likes, and testimonials"
        }
      ]
    },
    {
      title: "Trade vibes, then connect",
      body: "After a poke, two people take turns sending stickers and questions. Answers stay hidden until both have answered. Once connected, they share short videos with each other.",
      screenshots: [
        {
          label: "Vibe, Connection and Meetup",
          alt: "Sungay’s Vibe, Connection and Meetup screen showing progress between two people"
        }
      ]
    },
    {
      title: "Meet in person",
      body: "A meetup has a map, directions, live location, and its own chat. Scanning a QR code in person confirms the meetup and makes the two people friends.",
      screenshots: [
        { label: "Meetup map", alt: "A Sungay meetup map with directions and live location" },
        { label: "QR scan", alt: "Scanning a Sungay QR code to confirm a meetup" }
      ]
    },
    {
      title: "Stay friends",
      body: "Friends keep a permanent chat and can see each other’s posts. Chats support attachments and are cached for offline use.",
      screenshots: [
        {
          src: "/images/sungay/friends.webp",
          label: "Friends",
          alt: "Sungay’s Friends screen with a grid of three friends, faces blurred, over an illustrated room"
        },
        {
          src: "/images/sungay/chat.webp",
          label: "Chat",
          alt: "A Sungay chat in Filipino and English about where to meet"
        }
      ]
    },
    {
      title: "Stay in control",
      body: "Photos and videos are screened automatically. People can block someone, report a profile or anything posted, and delete their account in the app.",
      screenshots: [
        {
          src: "/images/sungay/account.webp",
          label: "Account and support",
          alt: "Sungay’s account screen with notifications, terms, privacy policy, support, and account deletion"
        }
      ]
    }
  ] as JourneyStage[],

  architecture: {
    intro:
      "The app and the web companion share one Firebase backend. The phone handles the interface and a local cache. Cloud Functions decide who may do what to whom.",
    clients: [
      { title: "Mobile app", body: "Flutter, iOS and Android" },
      { title: "Web companion", body: "Next.js, early version" }
    ],
    gate: "Sign-in and App Check",
    functions: {
      title: "Cloud Functions",
      body: "TypeScript. Checks eligibility and blocks on every person-to-person action."
    },
    data: ["Firestore", "Realtime Database", "Storage", "Cloud Messaging"],
    services: [
      { title: "Mux", body: "Video" },
      { title: "Cloud Vision", body: "SafeSearch screening" },
      { title: "Google Maps", body: "Maps and directions" }
    ]
  },

  challenges: [
    {
      title: "Keeping privacy rules on the server",
      problem:
        "A filter in the app only changes what the app shows. It can’t be the thing that protects someone, and security rules can’t check blocks across a list query.",
      decision:
        "I check eligibility and blocks on the server for every person-to-person action. For lists, the server keeps a blocked flag on each record and updates it in the same transaction as the block.",
      result: "Blocking applies to lists as well as direct actions, and doesn’t depend on the app to enforce it."
    },
    {
      title: "Confirming that two people really met",
      problem:
        "Friendship unlocks after a meetup, so the app needs evidence that both people are in the same place. Phone GPS is imprecise.",
      decision:
        "The meetup QR code refreshes every 15 seconds, and each scan is checked against both phones’ locations.",
      result:
        "A scan counts only when the phones are within 10 meters of each other, after allowing for GPS inaccuracy."
    },
    {
      title: "Notifications that led nowhere",
      problem:
        "The sender’s filters and the receiver’s filters can disagree. When they did, people got notifications that opened to “permission denied”.",
      decision: "I hold those notifications instead of dropping them.",
      result:
        "They are released if the receiver’s filters change to allow them, and expire after 30 days if not."
    },
    {
      title: "Responding to an App Store rejection",
      problem:
        "Apple rejected the first iOS submission in May 2026, for offering only Google sign-in and for explicit user content.",
      decision:
        "I added Sign in with Apple, screening of every photo and video, reporting tools, account deletion, and stricter terms.",
      result: "Fixes for the issues Apple raised are built. The iOS app is not yet approved."
    }
  ] as Challenge[],

  technical: {
    title: "More technical detail",
    notes: [
      {
        title: "Live comments without direct reads",
        body: "Comments are filtered and redacted for each viewer, so clients can’t read them directly. The server writes only a timestamp to Realtime Database. Open screens see it change and refetch through a function, with a 60-second poll as a fallback."
      },
      {
        title: "Changing the profile model safely",
        body: "Gender-inclusive profiles changed the data model. I used additive fields, dry-run migration scripts, and a staged deployment order so older app versions kept working."
      },
      {
        title: "Wallpapers without a geocoding service",
        body: "Wallpapers follow the user’s city and the position of the sun. The phone calculates the sun’s position from latitude, longitude, and time, and matches places from an offline catalog. The artwork is still placeholder."
      }
    ],
    stack: [
      { title: "Mobile", body: "Flutter and Dart in domain, data, and presentation layers. Riverpod for state, Hive for local cache, go_router for navigation." },
      { title: "Backend", body: "Firebase with about 130 exported Cloud Functions in TypeScript." },
      { title: "Web", body: "Next.js 15, React 19, and TypeScript." },
      { title: "Delivery", body: "GitHub Actions for checks, nightly regression, and staging and production deploys. Xcode Cloud for iOS. A local script for TestFlight and Play internal uploads." },
      { title: "Size", body: "Roughly 50,000 lines of Dart, 20,000 lines of backend TypeScript without tests, and 6,000 lines of web code." },
      { title: "Tests", body: "678 automated tests passing on December 28, 2026: 352 Flutter and 326 backend. CI also runs formatting, static analysis, and a coverage gate on selected files. Separate emulator scripts check access rules and data migrations." },
      { title: "Not in place", body: "Automated tests that run on real devices." },
      { title: "Experiment", body: "A camera pose and body-type prototype using TensorFlow Lite on the device. It is for development only and not part of the product." }
    ]
  },

  timeline: [
    { period: "February", body: "Baseline app and backend, CI/CD, and test coverage." },
    { period: "March", body: "Release preparation, iOS setup, QR friendship, and localization." },
    { period: "May", body: "Web companion, short videos, public sharing, and access requests. The first iOS submission was rejected." },
    { period: "June", body: "Video cleanup, rate limiting, and share-link tooling." },
    { period: "October to November", body: "Gender-inclusive profiles and discovery, an Android internal testing release, the Vibe, Connection and Meetup screen, and a profile redesign with new animations and wallpapers." },
    { period: "December", body: "Moderation, reporting, account deletion, held notifications, live likes and comments, iOS fixes, and work on the Android build tools." }
  ],

  status: {
    platforms: [
      { title: "Android", state: "Live on Google Play", body: "The version in the code is 3.0.0, build 22." },
      { title: "iOS", state: "Not yet approved", body: "The app is not on the App Store. Fixes for the issues raised in the May rejection are built." },
      { title: "Web companion", state: "Early version", body: "Some screens are placeholders and fall back to sample data." }
    ],
    inProgress: [
      "Android edge-to-edge display and build-tool updates, which still need visual checks on older Android versions"
    ]
  },

  roadmap: {
    phases: [
      {
        title: "Next: release readiness",
        items: [
          "Verify the latest features on physical iPhone and Android devices",
          "Get the iOS app approved on the App Store",
          "Replace placeholder wallpapers and store screenshots",
          "Give the mobile app a separate staging environment"
        ]
      },
      {
        title: "Then: link moments (not built yet)",
        items: [
          "Share YouTube, TikTok, Instagram, and Facebook links with a connection, using each platform’s official embed",
          "Turn each platform on or off from the server",
          "Later, add X links and “Share to Sungay” from other apps"
        ]
      },
      {
        title: "Ongoing: hardening",
        items: [
          "More tests for access rules and end-to-end journeys",
          "Data retention cleanup and further request protection",
          "Retire compatibility paths for older app versions"
        ]
      }
    ]
  },

  learnings
};
