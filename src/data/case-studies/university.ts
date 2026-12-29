import type { ArchitectureNode } from "../architecture";
import type { Section, Shot } from "./types";

const shot = (file: string, width: number, height: number, alt: string, caption: string): Shot => ({ src: `/projects/university/${file}.png`, width, height, alt, caption });

export const universityMap: ArchitectureNode[] = [
  { id: "pg", name: "PostgreSQL", role: "Source, runs locally", does: "Holds 18 tables covering students, courses, attendance, exams, fees and payments.", why: "Student systems are usually relational and change all day, which makes incremental loading worth solving.", input: "Seeded synthetic data", output: "Changed rows" },
  { id: "extract", name: "Incremental extract", role: "Python", does: "Reads rows changed since the last watermark, with a one-day lookback and a fixed upper bound.", why: "The upper bound stops rows slipping past while it runs. The watermark moves only after a successful write, so a failed run can be repeated.", input: "Watermark per table", output: "Parquet files" },
  { id: "landing", name: "ADLS Gen2 landing", role: "Raw files", does: "Stores each extract as Parquet. On the local setup the same step is a folder.", why: "Keeping the original files means Bronze can be rebuilt without going back to the source.", input: "Parquet files", output: "Dated batches" },
  { id: "bronze", name: "Bronze", role: "Append-only Delta", does: "Appends each batch as it arrived, with lineage columns. Batches it has already loaded are skipped.", why: "An untouched copy makes every later decision reversible.", input: "Landing batches", output: "Raw history" },
  { id: "silver", name: "Silver", role: "Cleaned and tested", does: "Keeps the latest version of each row, standardises values, applies quality rules and merges the result.", why: "This is the one place where bad rows are judged. Rejected rows go to quarantine with the rule they broke.", input: "Raw history", output: "Trusted rows and quarantine" },
  { id: "gold", name: "Gold", role: "Star schema", does: "Builds 7 dimensions, 4 facts and 3 marts. Student history is kept with SCD Type 2.", why: "Facts join to the version of the student that was true on that date, so old reports keep their meaning.", input: "Trusted rows", output: "14 tables" },
  { id: "bi", name: "Dashboards", role: "Databricks AI/BI", does: "Shows attendance eligibility, fee aging and course results.", why: "Each page reads one mart, so the logic lives in tested tables and not in the charts.", input: "Gold marts", output: "Three dashboards" },
  { id: "adf", name: "Data Factory", role: "Orchestration", does: "Finds the Databricks job by name, checks that exactly one exists, then runs it.", why: "Looking the job up by name means a redeploy with a new job ID breaks nothing.", input: "Manual trigger", output: "Bronze, Silver, Gold run" },
  { id: "tf", name: "Terraform", role: "Infrastructure as code", does: "Creates the 18 Azure resources, with managed identities in place of stored keys.", why: "The environment can be reviewed, removed and rebuilt from the repository.", input: "Configuration", output: "Azure environment" },
];

export const university: Section[] = [
  {
    id: "overview", title: "Overview",
    blocks: [{ kind: "text", body: [
      "A medallion lakehouse that takes a university's operational data from PostgreSQL to tested, dimensional tables on Azure Databricks.",
      "The Northfield Institute of Technology is fictional and all of its data is synthetic, generated from a fixed seed. The Azure deployment is real: I ran the pipeline there and checked the results against my local run.",
    ] }],
  },
  {
    id: "problem", title: "The problem",
    blocks: [{ kind: "text", body: [
      "Who is below the 75% attendance needed to sit an exam? Which fees are overdue, and for how long? The answers sit across 18 operational tables that keep changing.",
      "The history matters too. If a student changes program, last year's results should still count toward the program they were in at the time.",
    ] }],
  },
  { id: "architecture", title: "Architecture", wide: true, intro: "The first seven steps are the data path. The last two are what run it and build it.", blocks: [{ kind: "visual", id: "university-map" }] },
  {
    id: "migration", title: "One codebase, two platforms", intro: "I built it locally, then moved it to Azure without changing any pipeline code.",
    blocks: [
      { kind: "text", body: ["One small storage module decides where tables live. Two environment settings choose between local Delta folders and Unity Catalog. Everything above that module is identical in both places."] },
      { kind: "table", caption: "Row counts after the same data ran in both places", head: ["Gold table", "Local", "Azure"], numeric: [1, 2], rows: [
        ["fact_attendance", "3,981,184", "3,981,184"], ["fact_exam_result", "230,393", "230,393"], ["fact_payment", "92,274", "92,274"], ["fact_fee_invoice", "87,796", "87,796"],
        ["dim_student (current)", "5,717", "5,717"], ["mart_attendance_eligibility", "121,275", "121,275"], ["mart_fee_aging", "9,891", "9,891"], ["mart_course_results", "1,915", "1,915"],
      ] },
    ],
  },
  {
    id: "quality", title: "Bad rows are kept, with a reason",
    blocks: [
      { kind: "text", body: ["Six row-level rules either warn or reject. A rejected row goes to a quarantine table with the rule it broke, so nothing disappears silently. Bigger problems, such as null or duplicate keys or a full load at under half its usual size, stop the run before anything is merged."] },
      { kind: "stats", items: [{ value: "1,475", label: "attendance rows quarantined", note: "They pointed to records that don't exist, out of 3,963,845 in the clean seed" }, { value: "0", label: "duplicates in Silver", note: "after the same 6,442-row batch was delivered twice" }] },
      { kind: "compare", before: { title: "Counting payments only", body: "When a payment row was quarantined, its invoice looked unpaid. About 449 paid invoices, worth ₹1.14 crore, appeared as outstanding." }, after: { title: "Trusting the invoice status", body: "A bad payment row is a quality issue to report, not proof of debt. Invoices the source marks as paid are now left out of fee aging." }, note: "Synthetic data. The amount shows the size of the reporting error, not real money. Partly paid invoices with a quarantined payment can still look too high." },
    ],
  },
  {
    id: "failure", title: "Failing safely", wide: true, intro: "I forced Silver to fail. Gold did not run, so dashboards kept the last good data.",
    blocks: [{ kind: "shots", items: [
      shot("job-run-failure", 1142, 257, "Databricks job run: bronze succeeded, silver failed after two attempts, gold marked upstream failed", "The forced failure: Silver retried once, then Gold was held back"),
      shot("azure-job-run-success", 793, 114, "Databricks job run on Azure with bronze, silver and gold all succeeded", "A normal run on Azure"),
    ] }],
  },
  {
    id: "dashboards", title: "Dashboards", wide: true, intro: "Three Databricks dashboards, each reading one Gold mart.",
    blocks: [{ kind: "shots", items: [
      shot("dashboard-attendance", 1120, 1339, "Attendance eligibility dashboard with share below 75 percent by term and student status, and a list of at-risk students", "Attendance eligibility: who can still recover before exams"),
      shot("dashboard-fee-aging", 1124, 1064, "Fee aging dashboard with outstanding amounts by age bucket and fee type, and the oldest unpaid invoices", "Fee aging: what is owed, and for how long"),
      shot("dashboard-course-results", 1124, 1064, "Course results dashboard with pass rates and average scores by exam type, and the lowest pass rates", "Course results: pass rates by exam type and course"),
    ] }],
  },
  {
    id: "decisions", title: "Key engineering decisions",
    blocks: [{ kind: "decisions", items: [
      { title: "Merge only when the incoming row is newer", why: "Silver compares update times before overwriting, so replaying an old batch cannot undo a newer value.", cost: "The source must keep its update times honest." },
      { title: "Take “today” from the data", why: "Fee aging uses the latest date in the data, so a rerun gives the same answer on any day.", cost: "The report is only as current as the last load." },
      { title: "Managed identities, no stored keys", why: "Services sign in as themselves, so there are no storage keys or passwords to leak or rotate.", cost: "Data Factory has a broader role on the workspace than I would give it in production." },
    ] }],
  },
  {
    id: "delivery", title: "Delivery", wide: true, intro: "Every push runs four checks: unit tests, Terraform, the Databricks bundle, and a small end-to-end run done twice to prove that reruns are safe.",
    blocks: [{ kind: "shots", items: [
      shot("li-ci-green", 1134, 658, "GitHub Actions run with tests, terraform, bundle and end-to-end jobs all passing", "GitHub Actions, all four jobs passing"),
      shot("adf-pipeline", 1063, 493, "Azure Data Factory pipeline: find job, check that one job exists, then run the medallion job", "The Data Factory pipeline"),
    ] }],
  },
  {
    id: "results", title: "Results and limits",
    blocks: [
      { kind: "stats", items: [{ value: "~9 min", label: "full run on serverless", note: "Bronze, Silver and Gold, started from Data Factory" }, { value: "18", label: "Azure resources in Terraform" }] },
      { kind: "text", body: ["PostgreSQL still runs on my machine, and extracts are uploaded to Azure. A daily trigger exists but is paused, so runs are started by hand. Changes that arrive more than a day late fall outside the lookback and are missed."] },
    ],
  },
];
