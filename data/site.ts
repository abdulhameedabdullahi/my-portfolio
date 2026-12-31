export const site = {
  name: "Abdulhamid",
  fullName: "Abdulhamid Abdullahi Sulaiman",
  role: "Software Engineer",
  tagline: "I build software that helps people spot scams and work offline.",
  description:
    "Abdulhamid Abdullahi Sulaiman is a full-stack engineer in Nigeria who builds scam-detection, drug-verification and offline-first tools, from database schema to deployment.",
  intro:
    "Full-stack engineer in Nigeria, working worldwide. I take products from database schema to deployment, including ScamShield, a private, offline-first scam checker.",
  // Canonical URL for metadata, sitemap, RSS and OG images. Set NEXT_PUBLIC_SITE_URL
  // to the live domain; on Netlify, the build-time URL variable is used as a fallback.
  url: (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "https://abdulhamid.dev").replace(/\/$/, ""),
  email: "abdulhameedabdullahisulaiman@gmail.com",
  location: "Nigeria",
  availability: {
    status: "available" as "available" | "unavailable",
    label: "Available for new opportunities",
  },
};

export const siteHost = new URL(site.url).host;
