import { certifications, education } from "./experience";

export type Stage = "source" | "process" | "insight";

export const stages: Record<Stage, { title: string; subtitle: string }> = {
  source: { title: "Source", subtitle: "Foundation" },
  process: { title: "Process", subtitle: "Engineering" },
  insight: { title: "Insight", subtitle: "Impact" },
};

export type JourneyNode = {
  id: string;
  stage: Stage;
  label: string;
  icon: "education" | "learning" | "certificate" | "foundation" | "software" | "data" | "skills" | "projects" | "analytics" | "outcomes" | "summary" | "resume" | "contact";
  title: string;
  /** What entered the stage, what happened to it, and what came out. */
  input: string;
  transformation: string;
  output: string;
  link?: { href: string; label: string };
  /** Position on the desktop graph: column 0-6, row 0-4. */
  col: number;
  row: number;
  /** Set when the node has nothing real to show yet. Dev only. */
  needs?: string;
  action?: "resume";
};

const degree = education[0];

export const journeyNodes: JourneyNode[] = [
  {
    id: "education", stage: "source", label: "Education", icon: "education", col: 0, row: 1,
    title: degree ? degree.title : "Education",
    input: "An interest in how software works.",
    transformation: degree ? `Four years of computer science at ${degree.issuer}, ${degree.year}.` : "",
    output: "The fundamentals: programming, databases and systems.",
    needs: degree ? undefined : "Add your degree to `education` in src/data/experience.ts",
  },
  {
    id: "learning", stage: "source", label: "Continuous learning", icon: "learning", col: 0, row: 3,
    title: "Still ingesting",
    input: "PySpark that already works in my projects.",
    transformation: "Studying what happens underneath: Spark architecture, distributed processing and tuning.",
    output: "Pipelines designed for how the engine runs them. This one is in progress.",
    link: { href: "#skills", label: "See what I'm learning" },
  },
  {
    id: "certifications", stage: "source", label: "Certifications", icon: "certificate", col: 1, row: 3.6,
    title: "Certifications",
    input: "Courses and exams.",
    transformation: certifications.map((c) => `${c.title}, ${c.issuer} (${c.year})`).join("; ") || "None listed yet.",
    output: "Independent confirmation of the hands-on work.",
    needs: certifications.length ? undefined : "Add entries to `certifications` in src/data/experience.ts",
  },
  {
    id: "foundation", stage: "source", label: "Technical foundation", icon: "foundation", col: 1, row: 2,
    title: "Technical foundation",
    input: "A computer science degree, and constant practice.",
    transformation: "SQL, Python and JavaScript became everyday tools, on real applications and real records.",
    output: "Skills that carry over directly. SQL works the same way in a warehouse.",
  },
  {
    id: "data-engineering", stage: "process", label: "Data engineering", icon: "data", col: 2, row: 1,
    title: "Data engineering development",
    input: "Strong SQL and software engineering foundations.",
    transformation: "Built independent data systems with PySpark, Azure Databricks, Kafka, Airflow, Snowflake and dbt.",
    output: "Practical experience with batch processing, streaming, lakehouse design and analytics-ready data.",
    link: { href: "#architecture", label: "Explore the architectures" },
  },
  {
    id: "experience", stage: "process", label: "Software development", icon: "software", col: 2, row: 3,
    title: "Professional software development",
    input: "Requirements from a college that runs on this software every day.",
    transformation: "About 3.5 years on a live ERP and CRM: SQL Server reporting, PySpark reports, APIs and Angular modules.",
    output: "Software people depend on, and a clear view of where operational data comes from.",
    link: { href: "#about", label: "Read about my experience" },
  },
  {
    id: "projects", stage: "process", label: "Engineering projects", icon: "projects", col: 3, row: 1,
    title: "Engineering projects",
    input: "Problems worth solving: late data, duplicates, bad rows and lost history.",
    transformation: "A university lakehouse on Azure, a banking CDC pipeline, a member-data ETL and a retail database.",
    output: "Four public repositories, each with a case study that also says what was not tested.",
    link: { href: "#projects", label: "View projects" },
  },
  {
    id: "skills", stage: "process", label: "Technical skills", icon: "skills", col: 3, row: 3,
    title: "Technical skills",
    input: "Paid work and complete projects.",
    transformation: "Sorted by where I actually used each tool, not by a self-assessed score.",
    output: "An honest map of what I can do now, and what I am still learning.",
    link: { href: "#skills", label: "Browse technologies" },
  },
  {
    id: "outcomes", stage: "insight", label: "Project outcomes", icon: "outcomes", col: 4, row: 1,
    title: "Measured outcomes",
    input: "Finished pipelines.",
    transformation: "Counted, timed and broken on purpose, to see what would hold.",
    output: "3,981,184 attendance rows matched between local and Azure. Live banking changes reach Snowflake RAW in a median of 56 seconds.",
    link: { href: "#snapshot", label: "See what was measured" },
  },
  {
    id: "analytics", stage: "insight", label: "Analytics", icon: "analytics", col: 4, row: 3,
    title: "Analytics",
    input: "Modeled, tested tables.",
    transformation: "Dashboards in Databricks and Power BI, and business questions answered in SQL.",
    output: "Findings with their limits stated, so they can be used for a decision.",
    link: { href: "#analytics", label: "Open the analysis" },
  },
  {
    id: "summary", stage: "insight", label: "Summary", icon: "summary", col: 5, row: 2,
    title: "The short version",
    input: "Software engineering at work, data engineering through projects.",
    transformation: "Combined into one way of working: capture, test, model, explain.",
    output: "An engineer who understands both the application and the data it leaves behind.",
    link: { href: "#about", label: "More about me" },
  },
  {
    id: "resume", stage: "insight", label: "Resume", icon: "resume", col: 6, row: 1,
    title: "Resume",
    input: "Everything on this page.",
    transformation: "Compressed to paper.",
    output: "A PDF you can forward.",
    action: "resume",
  },
  {
    id: "contact", stage: "insight", label: "Contact", icon: "contact", col: 6, row: 3,
    title: "Contact",
    input: "A role or a data problem on your side.",
    transformation: "A conversation.",
    output: "A clear answer on whether I can help.",
    link: { href: "#contact", label: "Get in touch" },
  },
];

export const journeyEdges: [string, string][] = [
  ["education", "foundation"], ["learning", "foundation"], ["certifications", "foundation"],
  ["foundation", "experience"], ["foundation", "data-engineering"],
  ["experience", "skills"], ["data-engineering", "projects"], ["experience", "projects"], ["data-engineering", "skills"],
  ["skills", "analytics"], ["projects", "outcomes"], ["projects", "analytics"],
  ["analytics", "summary"], ["outcomes", "summary"],
  ["summary", "resume"], ["summary", "contact"],
];
