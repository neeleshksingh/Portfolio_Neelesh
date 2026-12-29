import { banking } from "./case-studies/banking";
import { ecommerce } from "./case-studies/ecommerce";
import { skypoints } from "./case-studies/skypoints";
import type { Section, Shot } from "./case-studies/types";
import { university } from "./case-studies/university";

export const categories = ["All", "Data Engineering", "Data Analytics", "Software Engineering"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  short: string;
  description: string;
  /** What kind of work it was, said plainly. */
  context: string;
  categories: Exclude<Category, "All">[];
  stack: string[];
  github: string;
  video?: string;
  metric: { value: string; label: string };
  /** A real screenshot where the repository has one, otherwise a drawn diagram. */
  cover: Pick<Shot, "src" | "alt"> | "dates" | "reviews";
  sections: Section[];
};

export const projects: Project[] = [
  {
    slug: "banking-cdc-pipeline",
    title: "Real-Time Banking CDC Pipeline",
    short: "Banking CDC pipeline",
    description: "Captures every change in a PostgreSQL banking database, streams it through Kafka into Snowflake, and serves tested dbt models to Power BI.",
    context: "Independent project, synthetic data",
    categories: ["Data Engineering", "Data Analytics"],
    stack: ["Python", "PostgreSQL", "Debezium", "Kafka", "MinIO", "Airflow", "Snowflake", "dbt", "Power BI"],
    github: "https://github.com/neeleshksingh/Banking-CDC-Pipeline",
    video: "https://youtu.be/48AUT9PBtKI",
    metric: { value: "56 s", label: "median from PostgreSQL commit to Snowflake RAW, for live changes" },
    cover: { src: "/projects/banking/01-overview.png", alt: "Power BI overview page of the banking report" },
    sections: banking,
  },
  {
    slug: "university-analytics-lakehouse",
    title: "University Analytics Lakehouse on Azure",
    short: "University lakehouse",
    description: "A medallion lakehouse in PySpark and Delta Lake, built locally and then moved to Azure Databricks with no changes to the pipeline code.",
    context: "Independent project, synthetic data",
    categories: ["Data Engineering", "Data Analytics"],
    stack: ["PySpark", "Delta Lake", "Azure Databricks", "ADLS Gen2", "Data Factory", "Unity Catalog", "Terraform", "GitHub Actions"],
    github: "https://github.com/neeleshksingh/University-Analytics-Lakehouse",
    metric: { value: "3.98M", label: "attendance rows, with matching counts on local and Azure runs" },
    cover: { src: "/projects/university/dashboard-attendance.png", alt: "Databricks dashboard showing attendance eligibility" },
    sections: university,
  },
  {
    slug: "skypoints-etl",
    title: "SkyPoints Member Data ETL",
    short: "SkyPoints ETL",
    description: "Validates airline loyalty files, quarantines what it cannot trust with an exact reason, and routes each member to one country table.",
    context: "Technical assessment",
    categories: ["Data Engineering"],
    stack: ["Python", "pytest", "Snowflake", "SQL"],
    github: "https://github.com/neeleshksingh/skypoints-etl",
    metric: { value: "61", label: "Python tests covering the validation and routing rules" },
    cover: "dates",
    sections: skypoints,
  },
  {
    slug: "ecommerce-sales-analytics",
    title: "E-Commerce Sales Analytics",
    short: "E-commerce analytics",
    description: "A nine-table PostgreSQL database for the public Olist dataset, with declared relationships and the business questions it is built to answer.",
    context: "Independent project, in progress",
    categories: ["Data Analytics"],
    stack: ["PostgreSQL", "SQL", "Python", "pandas"],
    github: "https://github.com/neeleshksingh/Ecommerce-Sales-Analytics",
    metric: { value: "99,441", label: "real orders in the source dataset, across nine tables" },
    cover: "reviews",
    sections: ecommerce,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
