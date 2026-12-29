/**
 * Every technology shown on the site. `logo` is a file in /public/logos.
 * Ideas such as change data capture have no logo, so they get a drawn symbol instead.
 */
export type Evidence = "work" | "project" | "learning";
export type Group = "data" | "cloud" | "analytics" | "software" | "learning";
export type Concept = "sql" | "cdc" | "elt" | "history" | "model" | "report" | "api" | "cluster" | "nodes" | "spark-deep";
export type Tech = {
  name: string;
  group: Group;
  evidence: Evidence[];
  /** One sentence on where it was used. */
  used: string;
  logo?: string;
  concept?: Concept;
};

export const groups: { id: Group; label: string; note: string }[] = [
  { id: "data", label: "Data Engineering", note: "Capturing, moving, storing and testing data" },
  { id: "cloud", label: "Cloud & DevOps", note: "Where pipelines run and how they ship" },
  { id: "analytics", label: "Analytics", note: "Turning modeled tables into answers" },
  { id: "software", label: "Software Engineering", note: "The professional foundation, about 3.5 years" },
  { id: "learning", label: "Currently Learning", note: "What I am studying now" },
];

export const evidenceLabels: Record<Evidence, string> = {
  work: "Professional work",
  project: "Independent projects",
  learning: "Currently learning",
};

const work: Evidence[] = ["work"], project: Evidence[] = ["project"], both: Evidence[] = ["work", "project"], learning: Evidence[] = ["learning"];

export const tech: Tech[] = [
  { name: "PySpark", group: "data", evidence: both, logo: "spark", used: "Bronze, Silver and Gold transformations in the university lakehouse, and attendance, exam and fee reports at work." },
  { name: "Delta Lake", group: "data", evidence: project, logo: "delta", used: "Storage for every lakehouse layer, with MERGE upserts that only accept newer rows." },
  { name: "Python", group: "data", evidence: both, logo: "python", used: "Incremental extracts, a Kafka consumer and the SkyPoints validation rules. Record checks in my NHAI role." },
  { name: "SQL", group: "data", evidence: both, concept: "sql", used: "Reporting queries and stored procedures at work. Models, marts and constraints in every project." },
  { name: "PostgreSQL", group: "data", evidence: project, logo: "postgresql", used: "Source database for the lakehouse and the CDC pipeline, and home of the e-commerce schema." },
  { name: "Apache Kafka", group: "data", evidence: project, logo: "kafka", used: "Carries banking change events. Offsets are committed only after the files are safely stored." },
  { name: "Debezium", group: "data", evidence: project, logo: "debezium", used: "Reads the PostgreSQL write-ahead log and turns each row change into an event." },
  { name: "Apache Airflow", group: "data", evidence: project, logo: "airflow", used: "Loads new files into Snowflake, then triggers dbt when data has actually arrived." },
  { name: "Snowflake", group: "data", evidence: project, logo: "snowflake", used: "Warehouse for the banking pipeline, and the target of the SkyPoints SQL." },
  { name: "dbt", group: "data", evidence: project, logo: "dbt", used: "Staging, snapshots and marts for banking, with 49 data tests on every build." },
  { name: "MinIO", group: "data", evidence: project, logo: "minio", used: "Object storage where the CDC consumer lands its Parquet files." },
  { name: "Change data capture", group: "data", evidence: project, concept: "cdc", used: "Log-based capture of inserts, updates and deletes in the banking pipeline." },
  { name: "ETL and ELT", group: "data", evidence: project, concept: "elt", used: "Transform before loading in SkyPoints. Load first and model later in banking." },
  { name: "SCD Type 2", group: "data", evidence: project, concept: "history", used: "Keeps past versions of students and customers, so old reports keep their meaning." },

  { name: "Azure Databricks", group: "cloud", evidence: project, logo: "databricks", used: "Runs the lakehouse as a three-task serverless job, deployed from an Asset Bundle." },
  { name: "ADLS Gen2", group: "cloud", evidence: both, logo: "azure", used: "Lake storage for the university project, and for CRM extracts at work." },
  { name: "Azure Data Factory", group: "cloud", evidence: project, logo: "datafactory", used: "Finds the Databricks job by name and runs it, using a managed identity." },
  { name: "Unity Catalog", group: "cloud", evidence: project, logo: "unitycatalog", used: "Governs the lakehouse tables and their access to storage." },
  { name: "Terraform", group: "cloud", evidence: project, logo: "terraform", used: "Defines the 18 Azure resources behind the lakehouse." },
  { name: "Docker", group: "cloud", evidence: project, logo: "docker", used: "Runs the banking stack locally: database, Kafka, storage, Airflow and the consumer." },
  { name: "GitHub Actions", group: "cloud", evidence: project, logo: "githubactions", used: "Tests, Terraform checks and an end-to-end lakehouse run on every push." },
  { name: "Azure DevOps", group: "cloud", evidence: work, logo: "azuredevops", used: "Release pipelines for the college ERP." },

  { name: "Power BI", group: "analytics", evidence: project, logo: "powerbi", used: "A six-page banking report on a star schema, including a page on pipeline health." },
  { name: "SQL reporting", group: "analytics", evidence: both, concept: "report", used: "Finance and academic reports on SQL Server at work." },
  { name: "Databricks AI/BI", group: "analytics", evidence: project, logo: "databricks", used: "Dashboards for attendance eligibility, fee aging and course results." },
  { name: "Data modeling", group: "analytics", evidence: project, concept: "model", used: "Star schemas for banking and the university, and a nine-table relational model for retail." },
  { name: "pandas", group: "analytics", evidence: project, logo: "pandas", used: "Batches change events into files, and loads the e-commerce CSVs." },

  { name: "Angular", group: "software", evidence: work, logo: "angular", used: "Modules of a live college ERP and CRM." },
  { name: "TypeScript", group: "software", evidence: work, logo: "typescript", used: "The language behind my application work." },
  { name: "SQL Server", group: "software", evidence: work, logo: "sqlserver", used: "Queries and stored procedures over 50,000+ records." },
  { name: "Node.js", group: "software", evidence: work, logo: "nodejs", used: "Backend services for the ERP." },
  { name: "Express.js", group: "software", evidence: work, logo: "express", used: "Web framework for Node.js services." },
  { name: "REST APIs", group: "software", evidence: work, concept: "api", used: "Response time cut by 20%, and repeat calls by 80% with caching." },
  { name: "NgRx", group: "software", evidence: work, logo: "ngrx", used: "State management across 13+ ERP modules." },
  { name: "JavaScript", group: "software", evidence: work, logo: "javascript", used: "The base for both frontend and Node.js work." },
  { name: "React", group: "software", evidence: work, logo: "react", used: "Component-based interfaces." },
  { name: "Next.js", group: "software", evidence: work, logo: "nextjs", used: "React applications, including this site." },
  { name: "MySQL", group: "software", evidence: work, logo: "mysql", used: "Relational storage for applications." },

  { name: "Spark architecture", group: "learning", evidence: learning, concept: "spark-deep", used: "How drivers, executors, stages and shuffles decide the speed of a job." },
  { name: "Distributed processing", group: "learning", evidence: learning, concept: "cluster", used: "Partitioning, skew and fault tolerance across many machines." },
  { name: "Advanced PySpark", group: "learning", evidence: learning, logo: "spark", used: "I already use PySpark in projects. This is about tuning it well." },
];

const byName = new Map(tech.map((t) => [t.name, t]));
/** Short names used on project cards. */
const alias: Record<string, string> = { Kafka: "Apache Kafka", Airflow: "Apache Airflow", "Data Factory": "Azure Data Factory" };
const extra: Record<string, string> = { pytest: "pytest" };
export const logoFor = (name: string) => byName.get(alias[name] ?? name)?.logo ?? extra[name];
