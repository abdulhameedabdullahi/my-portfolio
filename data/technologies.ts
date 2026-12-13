export interface TechItem {
  name: string;
  note?: string;
}

export interface TechCategory {
  id: string;
  label: string;
  items: TechItem[];
}

// Only verified technologies are listed here.
export const techCategories: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "HTML", note: "Semantic markup" },
      { name: "CSS", note: "Modern layout & animation" },
      { name: "JavaScript", note: "ES2023+" },
      { name: "TypeScript", note: "Type-safe development" },
      { name: "React", note: "Component architecture" },
      { name: "Next.js", note: "App Router, SSR/SSG" },
      { name: "Tailwind CSS", note: "Utility-first styling" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      { name: "Node.js", note: "JavaScript runtime" },
      { name: "Express", note: "REST API framework" },
      { name: "ASP.NET Core", note: "C# web framework" },
      { name: "REST APIs", note: "API design" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    items: [
      { name: "MongoDB", note: "Document store" },
      { name: "PostgreSQL", note: "Relational database" },
      { name: "MySQL", note: "Relational database" },
    ],
  },
  {
    id: "other",
    label: "Other",
    items: [
      { name: "Git", note: "Version control" },
      { name: "GitHub", note: "Collaboration & CI" },
      { name: "Docker", note: "Containerization" },
      { name: "AI APIs", note: "LLM & ML integration" },
      { name: "Authentication", note: "JWT, OAuth, sessions" },
      { name: "Cloud deployment", note: "Vercel, cloud hosts" },
    ],
  },
];

export const techStrip = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "PostgreSQL",
  "MongoDB",
  "Python",
  "AI APIs",
];
