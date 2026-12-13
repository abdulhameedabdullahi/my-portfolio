export interface ProjectLinks {
  live: string | null;
  github: string | null;
}

export interface CaseStudySection {
  heading: string;
  body: string[];
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  status?: "live" | "in-progress";
  tagline: string;
  description: string;
  stack: string[];
  year: string;
  featured?: boolean;
  links: ProjectLinks;
  accent: { from: string; to: string; glow: string };
  caseStudy: {
    overview: string;
    problem: CaseStudySection;
    why: CaseStudySection;
    solution: CaseStudySection;
    architecture: CaseStudySection;
    decisions: { title: string; detail: string }[];
    challenges: CaseStudySection;
    results: CaseStudySection;
    lessons: CaseStudySection;
  };
}

// TODO: replace null links with real URLs once available.
// Case study copy is qualitative — add verified metrics before publishing numbers.
export const projects: Project[] = [
  {
    slug: "code-to-content",
    name: "Code to Content",
    category: "AI Tool",
    status: "live",
    tagline: "AI tool that turns GitHub activity into X content.",
    description:
      "Reads a developer's GitHub activity and converts it into X posts that sound like the developer wrote them, not a generic AI model.",
    stack: ["Node.js", "TypeScript", "MongoDB", "Gemini API"],
    year: "2025",
    featured: true,
    links: { live: null, github: null }, // TODO: add live URL and repo
    accent: { from: "#c8f04b", to: "#8f83ff", glow: "rgba(200,240,75,0.22)" },
    caseStudy: {
      overview:
        "Code to Content connects to a developer's GitHub account, reads their activity, and drafts X posts written in their voice — so sharing work doesn't mean writing from scratch.",
      problem: {
        heading: "The problem",
        body: [
          "Developers ship meaningful work constantly but rarely document it publicly. Writing about it builds visibility and reputation, but it feels like a second job most people don't have time for.",
          "Generic AI writing tools make it worse — the output sounds like every other AI post, which defeats the purpose of personal branding.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "It sits at the intersection of my interests: developer tooling, content creation, and practical AI applications.",
          "I also wanted to solve a real annoyance I had myself — my GitHub history was full of interesting work that never became content.",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "The tool pulls activity via the GitHub API, distills it into meaningful milestones, and uses the Gemini API to draft platform-appropriate posts.",
          "The key design decision is voice: the pipeline is tuned so output sounds like the developer wrote it — specific, understated, technically literate — not like a generic AI model.",
          "Every output is a draft the user edits before posting. The AI amplifies the developer's voice rather than replacing it.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "A Node.js + TypeScript backend handles GitHub OAuth, activity ingestion, and content generation. MongoDB stores connected accounts, activity snapshots, and generated drafts so users can iterate without regenerating.",
          "The Gemini API is called with structured prompts per post format, and generated drafts are persisted for editing and reuse.",
        ],
      },
      decisions: [
        {
          title: "Voice over volume",
          detail:
            "The pipeline optimizes for sounding like the developer, not for sounding impressive. Specificity and restraint beat hype.",
        },
        {
          title: "Milestones over noise",
          detail:
            "Raw commit streams are noise. Activity is grouped into meaningful events — features, fixes, releases — before anything is drafted.",
        },
        {
          title: "Draft, don't publish",
          detail:
            "Auto-posting would be tone-deaf. Every output is a draft the user edits — authenticity stays with the human.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "GitHub activity is noisy — most commits are trivial. Deciding what counts as 'shareable' required heuristics plus editorial judgment in prompts.",
          "Keeping generated copy from sounding generic took several iterations on tone, structure, and few-shot examples.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "The project is a practical study in AI-assisted writing workflows where the model amplifies rather than replaces the author.",
          "Lesson: the best AI writing tools optimize for editability and voice fidelity, not one-shot perfection.",
        ],
      },
      lessons: {
        heading: "What I learned",
        body: [
          "Prompt design for tone is as important as prompt design for facts.",
          "OAuth + third-party APIs + AI pipelines is a pattern I now reach for often.",
        ],
      },
    },
  },
  {
    slug: "glucose-care",
    name: "Glucose Care",
    category: "Healthcare",
    status: "in-progress",
    tagline: "Multi-app healthcare platform for diabetic patient care.",
    description:
      "A modular backend ecosystem connecting patients, hospitals, pharmacies, labs, and insurance for diabetic patient care.",
    stack: ["Node.js", "TypeScript", "MongoDB", "OpenAI", "Zoom API", "Google Auth", "iOS Auth", "Firebase"],
    year: "2026",
    links: { live: null, github: null },
    accent: { from: "#6aa8ff", to: "#c8f04b", glow: "rgba(106,168,255,0.25)" },
    caseStudy: {
      overview:
        "Glucose Care is a modular healthcare platform for diabetic patient care — a backend ecosystem that connects patients, hospitals, pharmacies, labs, and insurance providers in one coordinated system.",
      problem: {
        heading: "The problem",
        body: [
          "Diabetic care is fragmented: patients juggle hospitals, pharmacies, labs, and insurers, each with its own records and communication channels.",
          "Caregivers and clinicians lack a single view of a patient's glucose data, medications, appointments, and coverage.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "Healthcare is one of the highest-impact domains for software that actually helps people. I wanted to explore how a modular, multi-actor system could coordinate care across organizations.",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "Glucose Care is designed as a modular backend ecosystem: separate services for patients, hospitals, pharmacies, labs, and insurance, coordinated through shared APIs and events.",
          "The platform integrates telehealth (Zoom API), AI-assisted insights (OpenAI), and multiple auth providers (Google, iOS, Firebase) so each actor can onboard through the channel they already use.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "A Node.js + TypeScript backend with MongoDB as the primary data store. Services are modular by domain — patient records, appointments, pharmacy fulfillment, lab results, and insurance coordination — communicating through well-defined API contracts.",
          "Firebase and platform auth providers handle identity; Zoom API powers remote consultations; OpenAI assists with care summaries and patient-facing explanations.",
        ],
      },
      decisions: [
        {
          title: "Modular by actor, unified by data",
          detail:
            "Each stakeholder gets a focused service, but patient data flows through shared contracts so no one works from stale records.",
        },
        {
          title: "Meet users on their platform",
          detail:
            "Google, iOS, and Firebase auth mean patients and staff onboard with credentials they already have — no new passwords to forget.",
        },
        {
          title: "AI as an assistant, not a decision-maker",
          detail:
            "OpenAI generates summaries and explanations for humans to review. Clinical decisions stay with clinicians.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "Healthcare data has strict integrity and privacy expectations — every module boundary had to be designed with consent and access control in mind.",
          "Coordinating five actor types with different workflows in one ecosystem is a genuinely hard systems-design problem.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "The project is teaching me how to design systems where correctness, privacy, and human workflows matter as much as features.",
          "Lesson: in healthcare software, the architecture is the product — trust is earned through boring, enforced guarantees.",
        ],
      },
      lessons: {
        heading: "What I'm learning",
        body: [
          "Modular ecosystems need strong contracts early — retrofitting boundaries into a monolith is painful.",
          "Multi-provider auth and third-party integrations (Zoom, Firebase) reward abstraction layers.",
        ],
      },
    },
  },
  {
    slug: "curtain-crafts",
    name: "Curtain Crafts",
    category: "Business System",
    status: "live",
    tagline: "Inventory and sales system for a multi-branch retail business.",
    description:
      "A database-backed inventory and sales system that replaced Excel for a multi-branch retail business, with role-based access and per-sale accountability.",
    stack: ["Node.js", "MongoDB"],
    year: "2025",
    links: { live: null, github: null }, // TODO: add live URL and repo
    accent: { from: "#8f83ff", to: "#4a90d9", glow: "rgba(143,131,255,0.22)" },
    caseStudy: {
      overview:
        "Curtain Crafts is a database-backed inventory and sales system built for a multi-branch retail business — replacing spreadsheets with real accountability.",
      problem: {
        heading: "The problem",
        body: [
          "The business ran on Excel across multiple branches. Stock levels drifted between sheets, sales weren't attributable to specific staff, and reconciling a day's takings meant manual cross-checking.",
          "For a retail business, inventory accuracy and per-sale accountability are the difference between profit and loss.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "A real business had a real problem, and spreadsheets had hit their limit. This was a chance to deliver software that directly affects someone's livelihood.",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "A Node.js + MongoDB system tracks inventory per branch, records every sale with the staff member responsible, and gives owners a consolidated view across locations.",
          "Role-based access ensures staff see only what they need — cashiers process sales, managers adjust stock, owners see everything.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "A REST API on Node.js serves a web frontend. MongoDB stores products, branch stock levels, sales records, and user roles. Every sale is a transaction that decrements stock and attributes the sale to a staff member atomically.",
        ],
      },
      decisions: [
        {
          title: "Per-sale accountability",
          detail:
            "Every sale records who made it. Shrinkage and disputes become traceable instead of anonymous.",
        },
        {
          title: "Role-based access",
          detail:
            "Cashiers, managers, and owners get different permissions — enforced server-side, not just hidden in the UI.",
        },
        {
          title: "Simplicity as a feature",
          detail:
            "The users aren't developers. The UI had to be fast and obvious — complexity was a bug, not a feature.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "Migrating live business data off Excel without disrupting daily operations required careful import validation.",
          "Designing for non-technical users meant every workflow had to be tested against real retail scenarios, not assumptions.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "The system replaced manual spreadsheet reconciliation with a single source of truth across branches.",
          "Lesson: business software succeeds on reliability and simplicity — the best feature is the one staff actually use.",
        ],
      },
      lessons: {
        heading: "What I learned",
        body: [
          "Real users expose every assumption in your design.",
          "Transactional integrity matters enormously when money and inventory are involved.",
        ],
      },
    },
  },
  {
    slug: "scamshield",
    name: "ScamShield",
    category: "AI Safety",
    tagline: "AI-powered scam and phishing detection.",
    description:
      "A tool that analyzes suspicious messages and links, combining heuristic checks with AI reasoning to warn users before they get hurt.",
    stack: ["Next.js", "TypeScript", "AI APIs", "Tailwind CSS"],
    year: "2025",
    links: { live: null, github: null },
    accent: { from: "#c8f04b", to: "#4a90d9", glow: "rgba(200,240,75,0.25)" },
    caseStudy: {
      overview:
        "ScamShield is an AI-assisted application that helps people evaluate suspicious messages, emails, and links before they interact with them.",
      problem: {
        heading: "The problem",
        body: [
          "Phishing and scam attempts are increasingly sophisticated, and most people have no fast way to sanity-check a suspicious message before clicking or replying.",
          "Existing tools tend to be either too technical for everyday users or too shallow to catch modern social-engineering attacks.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "I wanted to explore how large language models could be paired with deterministic checks to produce explanations a non-technical person can actually act on.",
          "The project also served as a deep dive into prompt design, safety guardrails, and building trustworthy AI-assisted UX.",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "ScamShield runs incoming content through a layered pipeline: pattern-based heuristics flag known scam structures, then an AI model reasons about intent, urgency cues, and impersonation tactics.",
          "The result is a plain-language verdict — likely safe, suspicious, or likely scam — with the specific signals that drove the decision.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "A Next.js frontend handles input and result rendering. Analysis requests go to an API layer that orchestrates heuristic checks and AI API calls, with results cached and rate-limited.",
          "The pipeline is modular: each detector returns structured signals that are combined into an explainable score rather than a black-box answer.",
        ],
      },
      decisions: [
        {
          title: "Explainability over accuracy theater",
          detail:
            "Every verdict lists the signals behind it. Users trust a system more when they can see why it flagged something.",
        },
        {
          title: "Heuristics first, AI second",
          detail:
            "Cheap deterministic checks run before any model call, keeping latency and cost low for obvious cases.",
        },
        {
          title: "Structured outputs",
          detail:
            "The model returns JSON with confidence and reasoning fields, which keeps the UI consistent and the pipeline testable.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "Tuning prompts so the model flags scams without producing false positives on legitimate urgent messages (bank alerts, delivery notices) was the hardest part.",
          "Balancing response latency with analysis depth required careful caching and a tiered pipeline.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "The project demonstrated that hybrid heuristic + LLM pipelines can produce useful, explainable safety tools.",
          "Key lesson: the UX of uncertainty matters as much as the model — showing confidence and signals builds more trust than a single verdict.",
        ],
      },
      lessons: {
        heading: "What I learned",
        body: [
          "AI features need guardrails, fallbacks, and honest communication about confidence.",
          "Deterministic preprocessing dramatically improves both cost and reliability of LLM-powered features.",
        ],
      },
    },
  },
  {
    slug: "copycat",
    name: "CopyCat",
    category: "Web3 Security",
    tagline: "Solana token identity and impersonation detection.",
    description:
      "A detection tool that identifies copycat and impersonator tokens on Solana by analyzing on-chain metadata and naming patterns.",
    stack: ["TypeScript", "Solana", "Node.js", "React"],
    year: "2025",
    links: { live: null, github: null },
    accent: { from: "#8f83ff", to: "#6aa8ff", glow: "rgba(143,131,255,0.25)" },
    caseStudy: {
      overview:
        "CopyCat helps users spot impersonator tokens on Solana — tokens that copy the name, symbol, or imagery of legitimate projects to trick buyers.",
      problem: {
        heading: "The problem",
        body: [
          "On permissionless chains, anyone can mint a token with any name or symbol. Impersonators exploit this constantly, and casual buyers have little signal to distinguish real projects from copies.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "The intersection of blockchain data and security problems is where I wanted to apply engineering rigor — on-chain data is public but messy, and the tooling gap is real.",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "CopyCat indexes token metadata and applies a scoring model across signals like name similarity, mint authority status, liquidity depth, holder distribution, and social-link consistency.",
          "Results are presented as a risk profile rather than a binary label, because on-chain signals are probabilistic.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "A Node.js indexing service polls Solana RPC endpoints and normalizes token metadata into a queryable store. A scoring engine computes risk signals, and a React frontend renders token reports.",
          "The system is designed to degrade gracefully when RPC providers are rate-limited.",
        ],
      },
      decisions: [
        {
          title: "Risk scoring, not verdicts",
          detail:
            "On-chain heuristics produce probabilities. Presenting a transparent score respects the uncertainty of the data.",
        },
        {
          title: "Provider abstraction",
          detail:
            "RPC access is abstracted behind an interface so providers can be swapped or load-balanced without touching scoring logic.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "Metadata on Solana is inconsistent — tokens can change metadata after minting, and off-chain JSON can be taken down or altered.",
          "Distinguishing coordinated impersonation from legitimate forks required iterating on the scoring model.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "The project deepened my understanding of Solana's token program, RPC infrastructure, and the realities of building on adversarial, open data.",
          "Lesson: in open systems, your threat model is the product. Every signal must be evaluated for how easily it can be gamed.",
        ],
      },
      lessons: {
        heading: "What I learned",
        body: [
          "Blockchain data pipelines reward careful normalization and caching.",
          "Security tooling must assume adversarial inputs by default.",
        ],
      },
    },
  },
  {
    slug: "drug-check",
    name: "Drug Check",
    category: "Public Health",
    tagline: "Verify drugs against Nigeria's NAFDAC database.",
    description:
      "An application that lets users check whether a drug is registered with NAFDAC, helping combat counterfeit medication in Nigeria.",
    stack: ["Next.js", "TypeScript", "REST APIs", "Tailwind CSS"],
    year: "2024",
    links: { live: null, github: null },
    accent: { from: "#6aa8ff", to: "#c8f04b", glow: "rgba(106,168,255,0.25)" },
    caseStudy: {
      overview:
        "Drug Check lets a user search for a medication and verify its registration status against NAFDAC (National Agency for Food and Drug Administration and Control) records.",
      problem: {
        heading: "The problem",
        body: [
          "Counterfeit drugs are a serious public-health problem in Nigeria. NAFDAC maintains a registration database, but it is not designed for quick public lookup.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "Public regulatory data is most useful when it is accessible. I wanted to see how far a civic-tech tool could go using publicly available government data.",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "The app provides a simple search interface over NAFDAC registration data, returning registration numbers, product details, and status in a readable format.",
          "Data is normalized and cached so lookups are fast and resilient to source-site changes.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "A Next.js frontend queries a lightweight API layer that serves normalized records. A scheduled ingestion process keeps the dataset fresh from the public source.",
        ],
      },
      decisions: [
        {
          title: "Normalize once, serve fast",
          detail:
            "Government data is messy. Normalizing at ingestion keeps the read path simple and the UI fast.",
        },
        {
          title: "Read-only by design",
          detail:
            "The tool only surfaces official records — it never guesses or infers safety beyond what the data states.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "Source data formats changed over time, requiring a resilient ingestion pipeline with validation and alerting.",
          "Drug naming is inconsistent (brand vs. generic names), so search needed fuzzy matching and aliases.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "The project showed how civic data can be turned into genuinely useful public tools with modest engineering effort.",
          "Lesson: data quality is the real product. Most of the work was normalization, not UI.",
        ],
      },
      lessons: {
        heading: "What I learned",
        body: [
          "Public-data projects live or die on ingestion pipelines.",
          "Honest, sourced information is more valuable than clever features in civic tech.",
        ],
      },
    },
  },
  {
    slug: "alu-e-mart",
    name: "Alu E-Mart",
    category: "E-Commerce",
    tagline: "Marketplace with customer, vendor, and admin roles.",
    description:
      "A full e-commerce platform supporting customers, vendors, and administrators with separate dashboards and workflows.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    year: "2024",
    links: { live: null, github: null },
    accent: { from: "#4a90d9", to: "#c8f04b", glow: "rgba(74,144,217,0.25)" },
    caseStudy: {
      overview:
        "Alu E-Mart is a multi-role e-commerce platform where customers browse and purchase, vendors manage products and orders, and admins oversee the marketplace.",
      problem: {
        heading: "The problem",
        body: [
          "Building a marketplace means three different user types with conflicting needs — discovery for buyers, operations for vendors, and control for admins — all in one system.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "It was a deliberate exercise in full-stack architecture: role-based access, transactional data flows, and admin tooling in one coherent product.",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "A shared Next.js + Node.js backend serves role-scoped APIs. Each role gets a purpose-built dashboard: storefront for customers, inventory and order management for vendors, and moderation and analytics for admins.",
          "PostgreSQL handles the relational core — products, orders, vendors, and users with enforced constraints.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "Role-based access control gates every API route. Order flows are transactional to keep inventory and payments consistent. The admin layer aggregates metrics across vendors.",
        ],
      },
      decisions: [
        {
          title: "Role-scoped APIs",
          detail:
            "Authorization is enforced server-side per route, not just hidden in the UI — the same lesson applies to every multi-user system.",
        },
        {
          title: "Relational core",
          detail:
            "E-commerce data is deeply relational; PostgreSQL constraints prevent the inventory and order inconsistencies that plague document-store marketplaces.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "Designing three coherent dashboards without tripling the UI effort required a shared component system with role-aware slots.",
          "Order state machines (pending → paid → shipped → delivered, plus refunds) needed careful modeling.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "The project solidified my understanding of RBAC, transactional integrity, and designing for multiple personas simultaneously.",
          "Lesson: multi-role products succeed or fail on how cleanly permissions and data boundaries are modeled early.",
        ],
      },
      lessons: {
        heading: "What I learned",
        body: [
          "Authorization belongs in the data layer, not the interface.",
          "Shared design systems scale across personas better than per-role forks.",
        ],
      },
    },
  },
  {
    slug: "blog-api",
    name: "Blog API",
    category: "Full-Stack",
    tagline: "Full-stack blogging app with auth and publishing.",
    description:
      "A complete blogging platform with user authentication, post management, and a publishing workflow.",
    stack: ["Node.js", "Express", "MongoDB", "JWT"],
    year: "2024",
    links: { live: null, github: null },
    accent: { from: "#8f83ff", to: "#4a90d9", glow: "rgba(143,131,255,0.22)" },
    caseStudy: {
      overview:
        "Blog API is a RESTful blogging backend with user registration, authentication, and full CRUD for posts — the foundation for a publishing platform.",
      problem: {
        heading: "The problem",
        body: [
          "Every content platform needs the same fundamentals: accounts, ownership, and content lifecycle. I wanted a clean, well-structured implementation of those primitives.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "It was my first serious full-stack build from scratch — a chance to learn API design, auth flows, and database modeling end to end.",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "An Express API exposes REST endpoints for auth and posts. JWT-based authentication protects write operations, and MongoDB stores users and posts with ownership references.",
          "Input validation and consistent error responses keep the API predictable for clients.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "Layered structure: routes → controllers → models. Mongoose schemas enforce post structure, and middleware handles auth, validation, and error formatting.",
        ],
      },
      decisions: [
        {
          title: "JWT auth",
          detail:
            "Stateless tokens keep the API scalable and simple — appropriate for a content API without complex session needs.",
        },
        {
          title: "Ownership at the model level",
          detail:
            "Posts reference their author; every mutation checks ownership server-side.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "Getting auth right — token expiry, protected routes, and ownership checks — required more care than the CRUD itself.",
          "Learning to structure a backend so it stays maintainable as endpoints grow.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "This project established the backend fundamentals I now apply to every API I build: validation, auth, ownership, and consistent errors.",
          "Lesson: boring, well-enforced fundamentals beat clever architecture every time.",
        ],
      },
      lessons: {
        heading: "What I learned",
        body: [
          "REST API design is mostly discipline: consistent naming, status codes, and error shapes.",
          "Auth is a cross-cutting concern that deserves middleware, not per-route improvisation.",
        ],
      },
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
