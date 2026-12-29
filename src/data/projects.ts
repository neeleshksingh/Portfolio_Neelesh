import { banking } from "./case-studies/banking";
import { ecommerce } from "./case-studies/ecommerce";
import { skypoints } from "./case-studies/skypoints";
import type { Section } from "./case-studies/types";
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
  /** The whole project in four short answers, shown at the top of its case study. */
  glance: { problem: string; built: string; result: string; measured: string };
  /** Extra verified figures, shown when the project leads the list. */
  facts?: { value: string; label: string }[];
  /** Which illustration to draw. */
  cover: "lakehouse" | "streaming" | "quality" | "retail";
  sections: Section[];
};

export const projects: Project[] = [
  {
    slug: "university-analytics-lakehouse",
    title: "University Analytics Lakehouse",
    short: "University lakehouse",
    description: "A Bronze, Silver and Gold lakehouse in PySpark and Delta Lake. It was built locally, then moved to Azure Databricks without changing the pipeline code.",
    context: "Independent project, synthetic data",
    categories: ["Data Engineering", "Data Analytics"],
    stack: ["PySpark", "Delta Lake", "Azure Databricks", "ADLS Gen2", "Data Factory", "Unity Catalog", "Terraform", "GitHub Actions"],
    github: "https://github.com/neeleshksingh/University-Analytics-Lakehouse",
    metric: { value: "3.98M", label: "attendance rows, with matching counts on local and Azure runs" },
    glance: {
      problem: "Reports on attendance, fees and results need 18 operational tables that change every day.",
      built: "An incremental extract, then Bronze, Silver and Gold tables with quarantine, student history and three dashboards.",
      result: "All 8 Gold tables I compared had the same row counts on my machine and on Azure.",
      measured: "Row counts from both runs. CI also builds the pipeline twice and fails if a Gold or quarantine count changes.",
    },
    facts: [
      { value: "3,981,184", label: "attendance rows, with the same count on my machine and on Azure" },
      { value: "1,475", label: "orphan records quarantined, exactly as many as were injected" },
      { value: "2 runs", label: "of the whole pipeline in every CI build, which fails if a Gold or quarantine count changes" },
    ],
    cover: "lakehouse",
    sections: university,
  },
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
    glance: {
      problem: "A nightly snapshot misses every change that was overwritten during the day.",
      built: "Change capture with Debezium and Kafka, Parquet files, Airflow loads into Snowflake, dbt models and a Power BI report.",
      result: "Live changes reach Snowflake RAW in a median of 56 seconds, and 95% arrive within 68.",
      measured: "From the PostgreSQL commit to the row in RAW, with synthetic data. dbt and Power BI are not included.",
    },
    cover: "streaming",
    sections: banking,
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
    glance: {
      problem: "Member files hold incomplete dates, blank names and unknown countries that can load as wrong values.",
      built: "Validation rules tested in Python, then written as set-based Snowflake SQL. Every rejected record is kept.",
      result: "4 of the 9 members provided were quarantined, each with an exact reason.",
      measured: "61 Python tests, and SQL checked against small sample files only.",
    },
    cover: "quality",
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
    glance: {
      problem: "Orders, payments and reviews arrive as nine separate files, with nothing to guarantee that they agree.",
      built: "A PostgreSQL schema, a Python loader and a data dictionary. The analysis SQL in the repository is still planned.",
      result: "Reviews average 4.44 when delivery takes five days or less, and 2.20 after thirty.",
      measured: "Queries over the public Olist dataset, run for this portfolio. They show a link, not a cause.",
    },
    cover: "retail",
    sections: ecommerce,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
