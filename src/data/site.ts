/**
 * Everything personal lives here. Any value left as `null` shows up as a dashed
 * "add this" marker in `npm run dev`, and is hidden from the production build.
 */
export const site = {
  name: "Neelesh Kumar Singh",
  role: "Data engineering and analytics, built on software engineering",
  headline: "I build data pipelines, and the analytics that depend on them.",
  intro:
    "Lakehouses, change data capture and tested data models, built end to end in independent projects and backed by about 3.5 years of professional software development.",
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
  /**
   * Used for canonical URLs, the sitemap and social cards. Read it on the server only.
   * Vercel supplies its own production domain when NEXT_PUBLIC_SITE_URL is not set.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")).replace(/\/$/, ""),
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
