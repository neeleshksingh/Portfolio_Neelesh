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
  title: string;
  body: string;
  items?: string[];
  link?: { href: string; label: string };
  /** Position on the desktop graph: column 0-6, row 0-4 (halves allowed). */
  col: number;
  row: number;
  /** Set when the node has nothing real to show yet. Dev only. */
  needs?: string;
  action?: "resume";
};

const list = (c: typeof education) => c.map((e) => `${e.title}, ${e.issuer} (${e.year})`);

export const journeyNodes: JourneyNode[] = [
  {
    id: "education", stage: "source", label: "Education", col: 0, row: 0,
    title: "Education", body: "Where the formal part of the foundation comes from.",
    items: list(education),
    needs: education.length ? undefined : "Add your degree to `education` in src/data/experience.ts",
  },
  {
    id: "learning", stage: "source", label: "Continuous learning", col: 0, row: 2,
    title: "Still ingesting", body: "PySpark is already in my projects. The current focus is what happens underneath it.",
    items: ["Spark architecture", "Distributed data processing"],
    link: { href: "#skills", label: "See all skills" },
  },
  {
    id: "certifications", stage: "source", label: "Certifications", col: 0, row: 4,
    title: "Certifications", body: "Courses and exams that back up the hands-on work.",
    items: list(certifications),
    needs: certifications.length ? undefined : "Add entries to `certifications` in src/data/experience.ts",
  },
  {
    id: "foundation", stage: "source", label: "Technical foundation", col: 1, row: 2,
    title: "Technical foundation", body: "The languages both halves of my work depend on. SQL carries straight over from application databases to warehouses.",
    items: ["JavaScript and TypeScript", "SQL", "Python"],
  },
  {
    id: "experience", stage: "process", label: "Software development", col: 2, row: 1,
    title: "Professional software development", body: "About 3.5 years on a live college ERP and CRM: Angular interfaces, REST APIs, and SQL Server reporting behind them.",
    items: ["Enterprise applications", "Reusable components", "REST APIs"],
    link: { href: "#about", label: "Read about my experience" },
  },
  {
    id: "data-engineering", stage: "process", label: "Data engineering", col: 2, row: 3,
    title: "Data engineering development", body: "Learned by building complete pipelines independently, from change capture through to tested warehouse models.",
    items: ["Kafka, Debezium and Airflow", "Snowflake and dbt", "PySpark and Delta Lake on Azure"],
    link: { href: "#architecture", label: "Explore the pipeline" },
  },
  {
    id: "skills", stage: "process", label: "Technical skills", col: 3, row: 1,
    title: "Technical skills", body: "Grouped by where I used them, professionally or in projects, instead of by a self-assessed score.",
    link: { href: "#skills", label: "Browse skills" },
  },
  {
    id: "projects", stage: "process", label: "Engineering projects", col: 3, row: 3,
    title: "Engineering projects", body: "Four projects: a banking CDC pipeline, a university lakehouse on Azure, a tested member-data ETL, and an e-commerce analytics database.",
    link: { href: "#projects", label: "View projects" },
  },
  {
    id: "analytics", stage: "insight", label: "Analytics", col: 4, row: 1,
    title: "Analytics", body: "Dashboards in Power BI and Databricks, and SQL questions answered on a real e-commerce dataset.",
    link: { href: "#analytics", label: "Open the analysis" },
  },
  {
    id: "outcomes", stage: "insight", label: "Project outcomes", col: 4, row: 3,
    title: "Measured outcomes", body: "A median of about 56 seconds from a live change to Snowflake RAW, and a university lakehouse where the row counts matched between local and Azure.",
    link: { href: "#snapshot", label: "See what was measured" },
  },
  {
    id: "summary", stage: "insight", label: "Summary", col: 5, row: 2,
    title: "The short version", body: "A software engineer who already knows how applications produce data, now building the systems that move, test and explain it.",
    link: { href: "#about", label: "More about me" },
  },
  {
    id: "resume", stage: "insight", label: "Resume", col: 6, row: 1,
    title: "Resume", body: "The same story on paper.", action: "resume",
  },
  {
    id: "contact", stage: "insight", label: "Contact", col: 6, row: 3,
    title: "Contact", body: "The end of this pipeline is a conversation.",
    link: { href: "#contact", label: "Get in touch" },
  },
];

export const journeyEdges: [string, string][] = [
  ["education", "foundation"], ["learning", "foundation"], ["certifications", "foundation"],
  ["foundation", "experience"], ["foundation", "data-engineering"],
  ["experience", "skills"], ["experience", "projects"],
  ["data-engineering", "skills"], ["data-engineering", "projects"],
  ["skills", "analytics"], ["projects", "analytics"], ["projects", "outcomes"],
  ["analytics", "summary"], ["outcomes", "summary"],
  ["summary", "resume"], ["summary", "contact"],
];
