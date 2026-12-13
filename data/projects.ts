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

// TODO: replace null links with real URLs. Case study copy is qualitative —
// add verified metrics before publishing numbers.
export const projects: Project[] = [
  {
    slug: "scamshield",
    name: "ScamShield",
    category: "AI Safety",
    tagline: "AI-powered scam and phishing detection.",
    description:
      "A tool that analyzes suspicious messages and links, combining heuristic checks with AI reasoning to warn users before they get hurt.",
    stack: ["Next.js", "TypeScript", "AI APIs", "Tailwind CSS"],
    year: "2025",
    featured: true,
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
    slug: "code-to-content",
    name: "Code to Content",
    category: "Developer Tools",
    tagline: "Turn GitHub activity into social media content.",
    description:
      "A tool that transforms GitHub activity — commits, PRs, releases — into ready-to-post social media content for developers.",
    stack: ["Next.js", "TypeScript", "GitHub API", "AI APIs"],
    year: "2025",
    links: { live: null, github: null },
    accent: { from: "#c8f04b", to: "#8f83ff", glow: "rgba(200,240,75,0.22)" },
    caseStudy: {
      overview:
        "Code to Content connects to a GitHub account and converts development activity into polished social posts, so developers can share their work without writing from scratch.",
      problem: {
        heading: "The problem",
        body: [
          "Developers ship meaningful work constantly but rarely document it publicly. Writing about it is valuable for visibility but feels like a second job.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "It sits at the intersection of my interests: developer tooling, content creation, and practical AI applications.",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "The tool pulls activity via the GitHub API, distills it into meaningful milestones, and uses AI to draft platform-appropriate posts that the user can edit before publishing.",
          "Human-in-the-loop editing is a core design decision — the AI drafts, the developer approves.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "Next.js handles auth (GitHub OAuth) and the UI. Server-side routes fetch and normalize activity, then call an AI API with structured prompts per platform.",
          "Generated drafts are stored so users can iterate without regenerating.",
        ],
      },
      decisions: [
        {
          title: "Draft, don't publish",
          detail:
            "Auto-posting would be tone-deaf. Every output is a draft the user edits — authenticity stays with the human.",
        },
        {
          title: "Milestones over noise",
          detail:
            "Raw commit streams are noise. The pipeline groups activity into meaningful events (features, fixes, releases) before drafting.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "GitHub activity is noisy — most commits are trivial. Deciding what counts as 'shareable' required heuristics plus editorial judgment in prompts.",
          "Keeping generated copy from sounding generic took several iterations on tone and structure.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "The project is a practical study in AI-assisted writing workflows where the model amplifies rather than replaces the author.",
          "Lesson: the best AI writing tools optimize for editability, not one-shot perfection.",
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
