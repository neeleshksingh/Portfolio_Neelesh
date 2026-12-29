/**
 * Everything personal lives here. Any value left as `null` shows up as a dashed
 * "add this" marker in `npm run dev`, and is hidden from the production build.
 */
export const site = {
  name: "Neelesh Kumar Singh",
  wordmark: "NEELESH",
  role: "Software engineer moving into data engineering and analytics",
  headline: "From building applications to engineering data‑driven systems.",
  intro:
    "I'm a software engineer expanding into data engineering and analytics, building scalable data pipelines, reliable transformations, and analytics-ready solutions.",
  /** Shown next to the hero buttons. Set to null to hide it. */
  availability: "Open to data engineering roles, with relocation across India" as string | null,
  location: null as string | null,
  links: {
    github: "https://github.com/neeleshksingh" as string | null,
    linkedin: "https://www.linkedin.com/in/neelesh-kumar-singh" as string | null,
    email: "neelesh1517@gmail.com" as string | null,
  },
  /** Path inside /public. Download buttons appear once the file exists. */
  resumePath: "/resume/Neelesh_Kumar_Singh_Data_Engineer.pdf",
  /** Used for canonical URLs, the sitemap and social cards. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "journey", label: "Journey" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "analytics", label: "Analytics" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;
