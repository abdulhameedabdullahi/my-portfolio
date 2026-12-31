export interface WritingItem {
  title: string;
  description: string;
  platform: "Article" | "Tutorial" | "Video" | "Thread";
  date: string; // TODO: replace with real publish dates
  url: string | null; // null = not yet published / link not supplied
}

// TODO: replace placeholder entries with real published content
export const writingItems: WritingItem[] = [
  {
    title: "Building a phishing detector with an LLM pipeline",
    description:
      "How ScamShield combines heuristic rules with language models to flag scam messages in real time.",
    platform: "Article",
    date: "Coming soon",
    url: null,
  },
  {
    title: "From GitHub activity to content, automatically",
    description:
      "The architecture behind Code to Content — turning commit history into social posts.",
    platform: "Tutorial",
    date: "Coming soon",
    url: null,
  },
  {
    title: "Designing APIs that survive real users",
    description:
      "Practical lessons on versioning, error handling, and auth from building production backends.",
    platform: "Article",
    date: "Coming soon",
    url: null,
  },
];

// Only items with a link are shown; the Writing section hides itself when this is empty.
export const publishedWriting = writingItems.filter((item) => item.url !== null);
