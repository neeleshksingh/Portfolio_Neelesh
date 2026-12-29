/** Where the skill was used. This replaces proficiency scores. */
export type Evidence = "work" | "project" | "learning";
export type Skill = { name: string; evidence: Evidence[] };
export type SkillGroup = { title: string; note: string; skills: Skill[] };

const s = (evidence: Evidence[], ...names: string[]): Skill[] => names.map((name) => ({ name, evidence }));

export const evidenceLabels: Record<Evidence, string> = {
  work: "Professional work",
  project: "Independent projects",
  learning: "Learning now",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Data engineering",
    note: "Capturing, moving, storing and testing data.",
    skills: [
      ...s(["work", "project"], "Python", "SQL", "PySpark"),
      ...s(["project"], "PostgreSQL", "Kafka", "Debezium", "Airflow", "Snowflake", "dbt", "Delta Lake", "MinIO", "Change data capture", "SCD Type 2"),
    ],
  },
  {
    title: "Cloud and delivery",
    note: "Where pipelines run and how they ship.",
    skills: [
      ...s(["work", "project"], "ADLS Gen2"),
      ...s(["project"], "Azure Databricks", "Azure Data Factory", "Unity Catalog", "Terraform", "Docker", "GitHub Actions"),
      ...s(["work"], "Azure DevOps"),
    ],
  },
  {
    title: "Data analytics",
    note: "Turning modeled tables into answers.",
    skills: [...s(["work", "project"], "SQL reporting"), ...s(["project"], "Power BI", "Databricks dashboards", "Data modeling", "pandas")],
  },
  {
    title: "Software engineering",
    note: "About 3.5 years of professional development.",
    skills: s(["work"], "Angular", "React", "Next.js", "TypeScript", "JavaScript", "NgRx", "Node.js", "Express.js", "REST APIs", "SQL Server", "MySQL"),
  },
  {
    title: "Currently learning",
    note: "Going deeper than the projects have needed so far.",
    skills: s(["learning"], "Spark architecture", "Distributed data processing"),
  },
];
