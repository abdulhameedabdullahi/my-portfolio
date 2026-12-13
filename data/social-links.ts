export interface SocialLink {
  label: string;
  href: string | null; // null = not yet supplied; rendered as disabled
  handle?: string;
}

// TODO: replace null hrefs with real profile URLs
export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: null, handle: "@yasir" },
  { label: "LinkedIn", href: null, handle: "in/yasir" },
  { label: "X / Twitter", href: null, handle: "@yasir" },
  { label: "YouTube", href: null, handle: "@yasir" },
];
