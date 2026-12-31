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
    tagline: "Private, offline-first scam message checker.",
    description:
      "Analyzes suspicious SMS, WhatsApp, and email messages for scam signals. Gemini Nano runs on-device via Firebase AI Logic and masks personal data before anything reaches the cloud.",
    stack: ["Next.js", "TypeScript", "Gemini Nano", "Firebase AI Logic", "Tailwind CSS"],
    year: "2026",
    links: { live: null, github: "https://github.com/abdulhameedabdullahi/Scamshield" },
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
      "A detection tool that identifies copycat and impersonator tokens on Solana by cross-checking mints against CoinGecko, inspecting token authorities, and scoring risk with AI-generated explanations.",
    stack: ["TypeScript", "Solana", "CoinGecko", "Gemini"],
    year: "2026",
    links: {
      live: "https://copycat-gold.vercel.app",
      github: "https://github.com/abdulhameedabdullahi/copycat",
    },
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
  {
    slug: "medicinelink",
    name: "MedicineLink",
    category: "Agentic Web",
    status: "in-progress",
    tagline: "Find which nearby pharmacy has your medicine — searched by independent pharmacy agents.",
    description:
      "An agentic medicine-finding platform for Kano, Nigeria. A patient's browser coordinates searches across three independent pharmacy agents and a NAFDAC registration checker, with explicit per-call consent and a visible trace of every request.",
    stack: ["Open Agentic Web", "TypeScript", "Node.js", "AgentLens"],
    year: "2026",
    links: { live: null, github: "https://github.com/abdulhameedabdullahi/medicinelink" },
    accent: { from: "#6aa8ff", to: "#8f83ff", glow: "rgba(106,168,255,0.25)" },
    caseStudy: {
      overview:
        "MedicineLink helps people in Kano find which nearby pharmacy has a medicine in stock. Instead of one central database, each pharmacy runs its own agent on its own website, and the patient's browser coordinates the search — asking permission before every call and showing a trace of everything that was requested and returned.",
      problem: {
        heading: "The problem",
        body: [
          "In Kano, finding a medicine often means physically going from pharmacy to pharmacy, not knowing who has it in stock, what it costs, or whether it is registered with NAFDAC.",
          "A central aggregator would need pharmacies to hand over their data — a hard sell. The Open Agentic Web spec offers another path: let each pharmacy publish its own agent and let the patient's browser do the coordination.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "It is a real test of whether agentic web principles work for a concrete, local problem — not a demo for its own sake.",
          "The project also forced honest answers to questions most agent demos skip: what does the agent ask permission for, what does a 'verified' label actually prove, and what happens when a call fails?",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "A patient app acts as coordinator: the user types a medicine name, and the browser — not a server — contacts three independent pharmacy sites plus a NAFDAC checker. Each pharmacy site is generated from a stock sheet by a build command, so onboarding a pharmacy is one build, not an integration project.",
          "Every remote call requires explicit browser consent, and a trace panel shows which site was asked, what was requested, and what came back. Results show stock, price, distance, and a registration status — with strict wording rules so 'Registration found' never claims more than the register snapshot proves.",
          "AgentLens, an open-source trust scanner included in the repo, audits any agentic site for problems before a user connects to it.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "Six sites run locally: the patient coordinator on port 8000, three generated pharmacy sites, a NAFDAC checker, and the AgentLens report. Pharmacy sites are static builds produced by a pharmacy-kit CLI that reads each pharmacy's stock CSV and profile.",
          "The agent runtime is deliberately immutable — a canonical copy lives in the coordinator and every pharmacy site must match it byte-for-byte, verified by a script in CI. Call budgets are enforced in the runtime: four remote calls per search, one per peer, ninety seconds total, stricter than the original spec.",
        ],
      },
      decisions: [
        {
          title: "Browser as coordinator, not server",
          detail:
            "Keeping orchestration in the patient's browser means no central service holds pharmacy data or user queries — consent and privacy are structural, not policy.",
        },
        {
          title: "Honest labels over marketing",
          detail:
            "Result cards are restricted to a fixed vocabulary — Registration found, expired, Needs review, Not found, Not checked — because a NAFDAC snapshot says nothing about where a specific pack came from.",
        },
        {
          title: "Immutable runtime, verifiable copies",
          detail:
            "Every pharmacy site must ship the exact same agent runtime, checked by hash comparison. Trust in a multi-party system starts with proving everyone runs the same rules.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "A four-call budget across three pharmacies and a checker leaves zero room for retries — the coordinator had to ask each pharmacy for stock and store details in a single request, and gracefully show 'Not checked' when the budget runs out.",
          "Cross-site agent calls in a real browser are constrained by CORS, timeouts, and inconsistent site behavior — the runtime needed defensive handling for partial and failed responses.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "The repo includes a complete local test infrastructure — Node tests plus Playwright browser checks on result cards — and a demo script designed to show consent happening live rather than pre-approved.",
          "Lesson: agentic systems earn trust through visible process — consent cards, call traces, and conservative claims — not through the autonomy of the agents themselves.",
        ],
      },
      lessons: {
        heading: "What I learned",
        body: [
          "Designing for failure is the real work: budgets, timeouts, and degraded states had to be specified before the happy path.",
          "The Open Agentic Web spec is a practical frame for multi-party automation — agents as published site capabilities, coordinated by the client.",
        ],
      },
    },
  },
  {
    slug: "payproof",
    name: "PayProof",
    category: "Fintech / Web3",
    status: "in-progress",
    tagline: "Verify on-chain payments by transaction, not screenshot.",
    description:
      "Merchants create payment requests and customers submit transaction hashes. Seven on-chain conditions are evaluated by a public TapeOut circuit on X Layer, producing a tamper-proof accept/reject decision anyone can re-run.",
    stack: ["Next.js", "TypeScript", "viem", "Prisma", "PostgreSQL", "TapeOut / X Layer"],
    year: "2026",
    links: {
      live: "https://payproof-three.vercel.app",
      github: "https://github.com/abdulhameedabdullahi/payproof",
    },
    accent: { from: "#c8f04b", to: "#4a90d9", glow: "rgba(200,240,75,0.22)" },
    caseStudy: {
      overview:
        "PayProof lets merchants create on-chain payment requests and verifies customer payments against the real X Layer transaction — not a screenshot. The accept/reject rule itself is a public TapeOut circuit on X Layer, so the decision logic is published, tamper-proof, and independently re-runnable.",
      problem: {
        heading: "The problem",
        body: [
          "Merchants accepting crypto payments have no easy way to verify a customer's claim of payment. Screenshots are trivially faked, and asking every merchant to read raw transaction data is unrealistic.",
          "Even a server-side verification has a trust problem: the merchant has to believe the server applied the rules honestly.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "It was built for the OKX X Layer TapeOut Accelerate hackathon — a chance to apply verifiable computing to a problem every crypto merchant actually has.",
          "The interesting question was whether a fixed rule could be moved from server code into a public circuit, making the acceptance logic itself auditable.",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "A merchant creates a payment request (amount, asset, note) and shares a pay link. The customer pays on X Layer from any wallet, then pastes the transaction hash.",
          "The server reads the real transaction and derives seven boolean checks — transaction success, correct recipient, sufficient amount, correct token, no hash reuse, enough confirmations, and freshness — packs them into one byte, and calls the TapeOut circuit's eval function on X Layer.",
          "The circuit returns VALID or INVALID. A TypeScript mirror of the rule runs alongside it; if the two disagree the result is ERROR rather than a guess. A public proof page lets anyone re-derive the inputs and re-run the circuit independently.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "Next.js 16 App Router handles API routes and the pay/proof pages. viem reads transactions, receipts, and logs from X Layer RPC. Prisma + Postgres store requests and verification history; Zod validates inputs; QR codes make pay links scannable.",
          "The TapeOut circuit is twelve NAND gates implementing VALID = A ∧ B ∧ C ∧ D ∧ E ∧ F ∧ G over the seven input bits — deliberately minimal because every gate is published in the netlist.",
        ],
      },
      decisions: [
        {
          title: "Rule on-chain, inputs off-chain",
          detail:
            "The circuit only sees seven bits — it cannot be lied to about what the chain says. The server derives inputs from public X Layer data that anyone can re-derive, so trust shifts from 'trust my server' to 'verify the math'.",
        },
        {
          title: "Dual evaluation with disagreement = error",
          detail:
            "The TypeScript mirror catches cases where the circuit and the server diverge. Surfacing ERROR instead of silently picking one keeps the system honest about its own consistency.",
        },
        {
          title: "Anti-replay as a first-class check",
          detail:
            "One transaction can only verify one request — the not_reused bit prevents a customer from paying once and submitting the same hash to every merchant.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "Mapping messy real transactions onto seven boolean conditions required careful edge-case work: partial payments, wrong tokens, stale transactions, and reused hashes each needed explicit handling.",
          "TapeOut's X Layer contracts are in test phase and upgradeable — the integration had to be built behind a CIRCUIT_MODE flag so the app works in mock mode until tape-out completes.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "The project demonstrates a pattern worth reusing: keep the decision rule tiny, public, and on-chain; keep the data gathering off-chain but fully reproducible.",
          "Lesson: verifiability is a product feature. A proof page where a third party can re-run the circuit is worth more than any server-side promise.",
        ],
      },
      lessons: {
        heading: "What I learned",
        body: [
          "viem makes raw chain interaction tractable — receipts, logs, and contract calls without a heavy SDK.",
          "Hackathon constraints (a brand-new circuit platform) reward honest architecture notes over pretending every dependency is production-ready.",
        ],
      },
    },
  },
  {
    slug: "lock-and-rank",
    name: "Lock & Rank",
    category: "Social / Gaming",
    status: "in-progress",
    tagline: "A daily blind-ranking game for Reddit.",
    description:
      "Players place five items into rank positions one at a time — no undo, no seeing the full list upfront. Scores reward closeness to the crowd's real ranking, with paid hints that eliminate wrong slots.",
    stack: ["Devvit", "React", "Hono", "TypeScript", "Tailwind CSS", "Redis"],
    year: "2026",
    links: { live: null, github: "https://github.com/abdulhameedabdullahi/lock-and-rank" },
    accent: { from: "#8f83ff", to: "#c8f04b", glow: "rgba(143,131,255,0.25)" },
    caseStudy: {
      overview:
        "Lock & Rank is a daily ranking game built on Reddit with Devvit. Five items appear one at a time; players lock each into a rank slot before the next appears, then compare their ordering against the crowd's. A new round drops every day.",
      problem: {
        heading: "The problem",
        body: [
          "Ranking games are a proven engagement loop, but most let players see everything before deciding — which turns the game into sorting rather than judgment.",
          "Building inside Reddit via Devvit also meant solving distribution and identity for free, while living inside a platform with strict review and capability constraints.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "The blind, one-at-a-time format creates real tension: you commit before you have full information, which is what makes the reveal satisfying.",
          "It was also a chance to build on Devvit — Reddit's app platform — where client, server, storage, and distribution are all provided but everything else is up to you.",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "Each round presents a category and five items sequentially. Players tap a rank slot and lock it in — used slots stay shut, no undo. After all five are placed, a score up to 100 points is revealed based on distance from the true ranking: exact = 20, one off = 12, two off = 6, three off = 2.",
          "On the first two items, a hint button rules out wrong slots for a 5-point cost, once per round — a deliberate cost-benefit decision that changes how people play.",
          "The backend is a Hono server on Devvit with Redis for daily rounds and crowd results; React 19 + Vite + Tailwind 4 power the client.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "Devvit provides the runtime: a React client bundled with Vite, a Hono server for round state and scoring, and Redis for persistence. Daily rounds are generated server-side so all players compare against the same items and ordering.",
          "Game rules live in plain TypeScript — lock state, slot occupancy, scoring distances — keeping the logic unit-testable outside the Reddit environment.",
        ],
      },
      decisions: [
        {
          title: "No undo as a core mechanic",
          detail:
            "Locking is permanent because commitment is what creates tension. Allowing undo would collapse the game back into sorting.",
        },
        {
          title: "Hints priced in points, not currency",
          detail:
            "A hint costs score, not money — it creates a meta-decision about information value without monetization pressure or predatory mechanics.",
        },
        {
          title: "Crowd ranking as ground truth",
          detail:
            "There is no 'correct' answer — the crowd's aggregate ordering is the benchmark, which keeps subjective categories fair and makes every round replayable against the group.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "Sequential reveal with locked slots required careful client state design — the UI has to feel responsive while enforcing rules the player cannot see yet.",
          "Platform constraints shaped everything: Devvit's review process, its Redis-backed storage model, and Reddit's UX conventions all had to be designed around rather than against.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "The game ships with unit tests, type checking, and lint scripts, and is structured for Reddit's launch review pipeline.",
          "Lesson: constraint-driven platforms like Devvit are a forcing function for clean separation between game rules, server state, and UI.",
        ],
      },
      lessons: {
        heading: "What I learned",
        body: [
          "Game feel lives in the small rules — slot locking, reveal timing, and scoring curves matter more than features.",
          "Building for a platform with a review process disciplines scope: every mechanic had to justify itself.",
        ],
      },
    },
  },
  {
    slug: "pulse-pager",
    name: "Pulse Pager",
    category: "Offline-First",
    tagline: "A modern pager for unreliable networks.",
    description:
      "A retro-style PWA that sends priority-labelled alerts between browser tabs or across devices via a small relay. Messages queue offline and deliver when signal returns, with delivery, read, and acknowledgment tracking plus escalation for unanswered emergencies.",
    stack: ["React", "TypeScript", "Vite", "IndexedDB", "BroadcastChannel", "Vercel Functions", "Upstash Redis", "PWA"],
    year: "2026",
    links: {
      live: "https://pulse-pager.vercel.app",
      github: "https://github.com/abdulhameedabdullahi/pulse-pager",
    },
    accent: { from: "#c8f04b", to: "#8f83ff", glow: "rgba(200,240,75,0.28)" },
    caseStudy: {
      overview:
        "Pulse Pager resurrects the 1990s pager for the Kiroween 2026 hackathon's Resurrection category: a small device that gets short, priority-labelled alerts through unreliable networks. It is an installable PWA with an offline queue, delivery tracking, and an optional cross-device relay — and no accounts, no AI.",
      problem: {
        heading: "The problem",
        body: [
          "Modern messaging assumes connectivity. In the situations where a pager mattered — spotty signal, dead zones, infrastructure failures — every mainstream app either fails silently or loses messages entirely.",
          "The pager's core value proposition was never the device; it was guaranteed delivery of a short alert. That idea deserved a modern rebuild.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "The hackathon category asked for a dead technology resurrected with modern tools — and the pager is a perfect case: simple protocol, brutal constraints, real utility.",
          "It was also a study in honest offline engineering: what can actually be guaranteed when the network cannot be trusted.",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "Messages carry one of three priority levels — Routine, Urgent, Emergency — each with distinct colour, icon, and wording so meaning survives without relying on colour alone. Status flows queued → sent → delivered → read → acknowledged.",
          "Two transports: a demo link where tabs on the same device talk over BroadcastChannel with no server at all, and a relay mode where two devices exchange alerts through Vercel functions backed by Upstash Redis, using shared room codes.",
          "Everything persists in IndexedDB via idb, so alerts survive reloads and offline periods. Emergency alerts that go unacknowledged escalate: pinned, re-alerted every two minutes, and the sender sees 'No answer yet' instead of a false 'Delivered'.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "React 18 + strict TypeScript on Vite, installable via vite-plugin-pwa. A domain layer owns message rules — createMessage, advanceStatus, receive, drainOrder — kept pure and unit-tested; a sync engine handles the offline queue and transport selection.",
          "The relay is two Vercel functions (send, poll) with per-device mailboxes in Redis: 200-alert capacity, 24-hour retention, rate limits per room. Specs for each feature live in the repo's .kiro/specs directory with requirements, designs, and task lists.",
        ],
      },
      decisions: [
        {
          title: "Two transports, one mental model",
          detail:
            "Same-device tabs use BroadcastChannel with zero infrastructure; cross-device uses the relay. Users get identical status semantics either way — the transport is an implementation detail.",
        },
        {
          title: "Escalation over silence",
          detail:
            "An emergency alert that is delivered but not acknowledged becomes NOT ACKNOWLEDGED and re-alerts — because 'delivered' and 'seen' are different promises, and emergencies cannot afford the gap.",
        },
        {
          title: "WCAG-verified palette",
          detail:
            "The retro LCD aesthetic was constrained by contrast requirements — every foreground/background pair is tested against WCAG AA, documented with measured ratios in the README.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "Offline-first messaging means the queue is the product: ordering, retry timing, deduplication, and persistence across reloads all had to be correct without a server to arbitrate.",
          "Honest status reporting was subtle — distinguishing 'sent', 'delivered', 'read', and 'acknowledged' across two different transports without overstating what each guarantees.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "The project includes property-based tests via fast-check (100 runs per property), unit tests for the domain layer, and a documented contrast-ratio audit for the palette.",
          "Lesson: reliability features are designed in layers — transport, queue, escalation — and each layer must degrade honestly rather than imply guarantees it cannot keep.",
        ],
      },
      lessons: {
        heading: "What I learned",
        body: [
          "Spec-driven development scales well for constraint-heavy projects: each feature got requirements, a design, and tasks before code.",
          "A pager is a masterclass in minimal protocol design — every byte of UI and every status transition has to earn its place.",
        ],
      },
    },
  },
  {
    slug: "candle-circle",
    name: "Candle Circle",
    category: "Offline-First",
    tagline: "A record keeper for ajo/esusu savings circles.",
    description:
      "An offline-first app for Nigerian rotating savings circles: track members, contributions, partial payments, and round payouts entirely on-device. It keeps the record — it never holds or moves money.",
    stack: ["React", "TypeScript", "Vite", "PWA"],
    year: "2026",
    links: {
      live: "https://candle-circle.vercel.app",
      github: "https://github.com/abdulhameedabdullahi/Candle-circle",
    },
    accent: { from: "#8f83ff", to: "#c8f04b", glow: "rgba(143,131,255,0.25)" },
    caseStudy: {
      overview:
        "Candle Circle is an offline-first record keeper for ajo and esusu rotating savings circles — the informal savings groups where members contribute a fixed amount each round and take turns receiving the whole pot. It shows who has paid, who is behind, and whose turn it is, with all data staying on the device.",
      problem: {
        heading: "The problem",
        body: [
          "Ajo/esusu circles are run on trust and notebooks. When contributions are partially paid, rounds overlap, or members dispute who has paid, the record-keeping itself becomes the source of conflict.",
          "Existing fintech tools want to hold the money — which circles deliberately avoid, since the organizer physically collects cash. What was missing was a trustworthy record, not another payment app.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "It is a Kiroween 2026 Resurrection project — taking a proven analog system (the rotating savings circle) and giving it modern local-first software without changing what makes it work: trust between people, not institutions.",
          "The hard constraint was the feature that isn't there: the app must be useful precisely because it refuses to touch money.",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "Organizers create a circle — name, contribution amount, members, payout order — and the app tracks each round: full payments, partial payments, and who is still behind. Once a round is fully paid, the payout is recorded and the turn passes to the next member.",
          "Backup and restore export a circle to a file; a plain-text status summary can be shared with the group so everyone sees the same record without installing anything.",
          "The whole app works offline and installs as a PWA — critical for users whose connectivity is intermittent and whose data is sensitive enough to keep local.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "A React + TypeScript frontend built with Vite, designed around a candlelit séance-table visual theme. All circle state lives on the device — no backend, no accounts, no telemetry.",
          "Domain logic is kept pure and testable: rounds, contributions, partial payments, and payout order are modeled explicitly rather than as ad-hoc booleans, which is what makes the 'who has paid' view trustworthy.",
        ],
      },
      decisions: [
        {
          title: "Record only, never custody",
          detail:
            "The app deliberately does not hold, transfer, or verify money. That boundary is the product — it keeps the tool out of regulatory territory and preserves the circle's existing trust structure.",
        },
        {
          title: "Partial payments as first-class state",
          detail:
            "Real circles are messy — someone pays half, catches up next round. Modeling partials explicitly beats forcing users into paid/unpaid binaries that don't match reality.",
        },
        {
          title: "File-based backup over sync",
          detail:
            "Backup/restore via file export respects that circles are small, trust-based groups. It avoids building accounts and sync infrastructure that the use case doesn't justify.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "Designing for financial trust without financial features meant every state transition — payment recorded, round complete, payout handed over — had to be unambiguous to a non-technical user.",
          "Offline-first plus installable meant the entire data model had to live client-side with reliable persistence and a restore path that survives device changes.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "The project shows that 'boring' local-first tools can serve real economic behavior that Silicon Valley ignores — informal savings systems move billions annually.",
          "Lesson: sometimes the most valuable software feature is the one you refuse to build.",
        ],
      },
      lessons: {
        heading: "What I learned",
        body: [
          "Domain modeling matters more than UI polish when the product is a record people rely on for money decisions.",
          "Constraints can be the design: 'no money handling' produced a simpler, safer, more deployable product.",
        ],
      },
    },
  },
  {
    slug: "ghoststack",
    name: "GhostStack",
    category: "No-Code Tool",
    tagline: "HyperCard-style app builder for small traders, offline and in Naira.",
    description:
      "Small business owners arrange cards and fixed-action buttons to build their own stock, sales, debt, and daily-summary apps — no coding, no internet required. Data stays on-device; stacks export and import as files.",
    stack: ["React", "TypeScript", "Vite", "IndexedDB", "PWA", "Vitest", "fast-check"],
    year: "2026",
    links: {
      live: "https://ghoststack-tan.vercel.app",
      github: "https://github.com/abdulhameedabdullahi/ghoststack",
    },
    accent: { from: "#4a90d9", to: "#c8f04b", glow: "rgba(74,144,217,0.28)" },
    caseStudy: {
      overview:
        "GhostStack resurrects Apple's 1987 HyperCard for small traders: a builder where a shop owner arranges cards and buttons to create their own stock, sales, and debt-tracking app in minutes — no coding, no constant internet, data on the device.",
      problem: {
        heading: "The problem",
        body: [
          "Small traders track money in notebooks because business software is too complex, too expensive, or needs a connection they don't have. Spreadsheets are barely better.",
          "HyperCard proved ordinary people can build their own tools when the primitives are simple enough — but it died with its hardware. The idea deserved a modern, offline-first revival.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "It is a Kiroween 2026 Resurrection project — and a deliberate study in radical simplicity: what is the smallest set of primitives that lets a non-technical person build a real business tool?",
          "Money correctness was the hard constraint: Nigerian Naira has kobo, floats are unacceptable for money, and every arithmetic path needed to be provably safe.",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "Four card types cover the domain: Stock, Sales log, Debts, and Daily summary. Fixed button actions — add item, record sale, record debt, mark debt paid, show today's totals — keep the action vocabulary small enough to learn in minutes.",
          "A Builder mode lets owners add, rename, reorder, and delete cards; Play mode is the everyday interface. Two or three starter stacks mean a new user has a working app before touching the builder.",
          "Everything runs offline as an installable PWA. Stacks export and import as files, and WhatsApp share templates let owners send summaries to their groups.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "Vite + React + strict TypeScript with plain CSS variables — no UI framework, keeping the bundle small for low-end devices. IndexedDB via idb persists stacks on-device.",
          "Domain logic is pure functions returning Result types: money is stored as kobo integers, never floats; mutations never mutate inputs. Property-based tests with fast-check guard every invariant — including a real overflow bug in recordSale that unit tests missed.",
          "Nine Kiro specs drove the build (foundation, cards, builder mode, PWA, WhatsApp share), each with requirements, design, tasks, and manual checks; hooks ran domain tests automatically on every save.",
        ],
      },
      decisions: [
        {
          title: "Fixed actions over free-form logic",
          detail:
            "Buttons do predefined things rather than executing user code. That constraint is what makes the builder safe for non-programmers — there is no way to build a broken formula.",
        },
        {
          title: "Kobo integers, Result types, pure functions",
          detail:
            "Money rules were enforced structurally: no floats anywhere, errors as values instead of exceptions, and pure domain functions so every behavior is testable in isolation.",
        },
        {
          title: "File-based portability",
          detail:
            "Stacks export/import as files instead of syncing through accounts — matching how traders actually share and back up, with zero infrastructure to run or pay for.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "Designing a builder that feels like play rather than programming required ruthless pruning — every card type and button had to justify itself against the notebook it replaces.",
          "Money correctness under property testing surfaced subtle issues, including a quantity × unit-cost overflow that all the unit tests had passed.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "The repo documents a full spec-driven build: 9 specs, 5 steering files, automated hooks, and 50+ property tests — a reproducible record of how the project was made.",
          "Lesson: property-based testing is not optional for money code. The overflow bug it caught would have corrupted real accounts.",
        ],
      },
      lessons: {
        heading: "What I learned",
        body: [
          "Constraints create products: fixed actions and four card types are why a trader can use this without training.",
          "Spec-driven workflows plus property tests let an agentic workflow produce auditable, correct software — requirements first, tests confirming each task.",
        ],
      },
    },
  },
  {
    slug: "multi-tenant-saas-api",
    name: "Multi-Tenant SaaS API",
    category: "Backend Infrastructure",
    tagline: "Production-ready multi-tenant REST API starter.",
    description:
      "A Node.js + TypeScript + PostgreSQL boilerplate that solves the hard SaaS problems upfront — row-level tenant isolation, JWT auth with refresh rotation, RBAC, org invitations, S3 avatars, Redis rate limiting, and AI summarisation.",
    stack: ["Node.js", "TypeScript", "Express", "PostgreSQL", "Prisma", "JWT", "Redis", "AWS S3", "Gemini", "Docker", "Jest"],
    year: "2026",
    links: { live: null, github: "https://github.com/abdulhameedabdullahi/Multi-Tenant-SaaS-API" },
    accent: { from: "#6aa8ff", to: "#4a90d9", glow: "rgba(106,168,255,0.25)" },
    caseStudy: {
      overview:
        "Multi-Tenant SaaS API is a reusable backend starter for SaaS products: Express + TypeScript + PostgreSQL with the cross-cutting concerns every SaaS needs — tenancy, authentication, authorization, file storage, rate limiting, email, and AI — solved before any business logic is written.",
      problem: {
        heading: "The problem",
        body: [
          "Every SaaS product rebuilds the same foundation: auth, tenants, roles, invitations, uploads, rate limits, transactional email. Each is easy to get subtly wrong, and multi-tenancy bugs are the ones that leak one customer's data to another.",
          "I wanted a reference implementation where tenant isolation is structural — enforced by the data layer, not by remembering to filter in every query.",
        ],
      },
      why: {
        heading: "Why I built it",
        body: [
          "After building several products, the repeated pattern was clear: 70% of backend work is plumbing, and the plumbing is where the risk lives.",
          "A well-tested boilerplate is a force multiplier — and a public one is a portfolio piece that demonstrates backend depth better than another CRUD app.",
        ],
      },
      solution: {
        heading: "The solution",
        body: [
          "Row-level tenant isolation via Prisma middleware: every tenant-scoped table carries tenantId, and an AsyncLocalStorage-backed layer injects WHERE tenantId = ? and soft-delete filters on every query automatically — no manual filtering in service code.",
          "Tenant context flows through an x-tenant-id header validated by middleware that confirms active membership and attaches role data to the request. Three hierarchical roles — ADMIN, MEMBER, VIEWER — gate every route.",
          "The rest of the foundation: JWT access + rotating refresh tokens, organisation invitations by email, avatars in AWS S3, Redis-backed rate limiting, Gemini-powered text summarisation, Nodemailer email, Docker + docker-compose, and Jest/Supertest integration tests against a real Postgres.",
        ],
      },
      architecture: {
        heading: "Architecture",
        body: [
          "Express middleware pipeline: authenticate → requireTenant → requireRole → validate → handler. Modules are organized by domain (auth, organisations, users, AI) over shared libraries.",
          "PostgreSQL 16 + Prisma 5 with migration-based schema management; Redis 7 for rate limiting; AWS S3 for files. Responses use a consistent envelope — success/data or success/error with codes — and list endpoints return cursor pagination.",
          "Docker compose brings up Postgres and Redis locally; the production image runs prisma migrate deploy on startup before serving traffic.",
        ],
      },
      decisions: [
        {
          title: "Isolation in the ORM, not the routes",
          detail:
            "Tenant filtering lives in a Prisma middleware backed by AsyncLocalStorage — a developer cannot forget a WHERE clause because they never write one. Isolation bugs become structurally impossible.",
        },
        {
          title: "Refresh token rotation",
          detail:
            "Refresh tokens rotate on every use and invalidate on logout, so a stolen token has a short useful life. Standard practice, but easy to skip — here it's built in and tested.",
        },
        {
          title: "Consistent envelope and cursor pagination",
          detail:
            "Every response shares one shape and every list paginates by cursor. Clients can be built once and reused across every endpoint — API consistency as a feature.",
        },
      ],
      challenges: {
        heading: "Challenges",
        body: [
          "Prisma middleware runs outside the request's async context in some edge cases — getting AsyncLocalStorage propagation correct across the middleware chain required careful testing.",
          "Invitation flows have awkward states (expired, already-member, wrong-email); each needed explicit handling and test coverage rather than implicit assumptions.",
        ],
      },
      results: {
        heading: "Results & lessons",
        body: [
          "The boilerplate ships with integration tests covering the auth flow, organisation management, invitations, and RBAC enforcement — the risky parts are verified, not just written.",
          "Lesson: multi-tenancy is a data-layer problem. Solve it once, structurally, and every feature built on top inherits the guarantee.",
        ],
      },
      lessons: {
        heading: "What I learned",
        body: [
          "The hardest part of a boilerplate is deciding what NOT to include — every abstraction is a commitment a future user has to understand.",
          "Testing multi-tenant isolation requires a real database and deliberate cross-tenant test cases; mocks would have hidden exactly the bugs that matter.",
        ],
      },
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

// Shown on the home page, in this order. Everything else lives on /projects.
export const featuredSlugs = ["scamshield", "pulse-pager", "copycat", "candle-circle"] as const;

export const featuredProjects: Project[] = featuredSlugs.map((slug) => {
  const project = getProject(slug);
  if (!project) throw new Error(`Featured project "${slug}" not found`);
  return project;
});
