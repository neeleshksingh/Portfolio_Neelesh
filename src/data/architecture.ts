export type Kind = "ingest" | "store" | "process" | "serve" | "platform";
export const kinds: Record<Kind, string> = { ingest: "Ingestion", store: "Storage", process: "Processing", serve: "Serving", platform: "Platform" };

export type ArchitectureNode = {
  id: string;
  name: string;
  role: string;
  kind: Kind;
  logo: string;
  does: string;
  why: string;
  input: string;
  output: string;
  challenge: string;
  /** Where to find it in the repository, and what it does there. */
  project: string;
  /** The same change, as it might look at this hop. Illustrative values only. */
  record?: string;
};
export type Architecture = { label: string; steps: ArchitectureNode[]; platform: ArchitectureNode[]; perRow: number };

export const universityArchitecture: Architecture = {
  label: "University lakehouse architecture",
  perRow: 7,
  steps: [
    { id: "pg", name: "PostgreSQL", role: "Source database", kind: "ingest", logo: "postgresql",
      does: "Holds 18 tables covering students, courses, attendance, exams, fees and payments.", why: "Student systems are usually relational and change all day, which makes incremental loading worth solving.",
      input: "Seeded synthetic data", output: "Changed rows", challenge: "Realistic data without real students. Behaviour profiles and a fixed seed make every wrong number reproducible.",
      project: "The schema is defined once in SQLAlchemy. A seed mode loads about four years of history, and a delta mode adds one day at a time." },
    { id: "extract", name: "Incremental extract", role: "Watermark, Python", kind: "ingest", logo: "python",
      does: "Copies rows changed since the last watermark into Parquet files.", why: "Re-reading 18 tables on every run is wasteful. The source uses soft deletes, so watermarks are enough and simpler than CDC.",
      input: "Watermark per table", output: "Parquet files", challenge: "A transaction can commit late with an older timestamp. A one-day lookback re-reads recent rows to catch it.",
      project: "A control table stores each watermark. The upper bound is fixed before copying, and the watermark moves only after success." },
    { id: "landing", name: "ADLS Gen2", role: "Landing zone", kind: "store", logo: "azure",
      does: "Keeps every extract as dated Parquet batches.", why: "The original files stay available, so Bronze can be rebuilt without going back to the source.",
      input: "Parquet files", output: "Dated batches", challenge: "Azure cannot reach a database on my laptop, so extracts are uploaded to the lake.",
      project: "Files land under the table name, ingest date and batch ID. Locally, the same step is a folder." },
    { id: "bronze", name: "Bronze", role: "Raw Delta tables", kind: "store", logo: "delta",
      does: "Appends each batch exactly as it arrived, with its source file and load time.", why: "An untouched copy makes every later decision reversible.",
      input: "Landing batches", output: "Raw history", challenge: "A rerun skips batch IDs that are already loaded. Bronze does not compare rows, so the same rows delivered again are kept as raw history.",
      project: "I delivered one batch twice on purpose. Bronze kept both copies, 12,884 rows, and Silver merged them into 6,438 with no duplicates." },
    { id: "silver", name: "Silver", role: "Clean and tested", kind: "process", logo: "spark",
      does: "Keeps the latest version of each row, applies the quality rules, then merges the result.", why: "One place judges bad rows. Rejected rows go to quarantine with the rule they broke.",
      input: "Raw history", output: "Trusted rows and quarantine", challenge: "An old batch must never overwrite newer data. MERGE updates a row only when the incoming one is newer.",
      project: "On the clean seed, 1,475 orphan attendance rows were quarantined, exactly the number the generator had injected." },
    { id: "gold", name: "Gold", role: "Star schema", kind: "process", logo: "spark",
      does: "Builds 7 dimensions, 4 facts and 3 marts.", why: "Reports about past terms should show the program a student was in then, not today.",
      input: "Trusted rows", output: "14 modeled tables", challenge: "Closing the record of a deleted student hid money they still owed. Deletion became a tracked attribute instead.",
      project: "The student dimension keeps history with SCD Type 2, and facts join to the version valid on the date of the event." },
    { id: "bi", name: "AI/BI dashboards", role: "Databricks", kind: "serve", logo: "databricks",
      does: "Shows attendance eligibility, fee aging and course results.", why: "Each page reads one mart, so the logic lives in tested tables and not in chart settings.",
      input: "Gold marts", output: "Three dashboards", challenge: "“Overdue” depends on today's date. The marts take their date from the data, so a rerun gives the same answer.",
      project: "The dashboards are stored in the repository as code." },
  ],
  platform: [
    { id: "adf", name: "Data Factory", role: "Orchestration", kind: "platform", logo: "datafactory",
      does: "Triggers the Databricks job that runs Bronze, Silver and Gold in order.", why: "It is the standard Azure orchestrator, and it leaves the transformation work to Databricks.",
      input: "Manual run or schedule", output: "One Databricks job run", challenge: "A redeployed job gets a new ID. Data Factory looks the job up by name, and fails if it does not find exactly one.",
      project: "A daily trigger exists and is paused to save credit, so runs are started by hand." },
    { id: "uc", name: "Unity Catalog", role: "Governance", kind: "platform", logo: "unitycatalog",
      does: "Holds the lakehouse tables and controls their access to storage.", why: "Tables get one governed name, so no code needs a storage path or key.",
      input: "Delta tables in ADLS", output: "Named, governed tables", challenge: "The same code also had to run locally, where there is no catalog.",
      project: "One storage module maps each table to a local folder or a catalog name. Moving to Azure needed only a catalog parameter." },
    { id: "tf", name: "Terraform", role: "Infrastructure as code", kind: "platform", logo: "terraform",
      does: "Creates the 18 Azure resources, including the role assignments.", why: "The environment can be reviewed, removed and rebuilt from the repository, which also keeps the cost near zero.",
      input: "Configuration files", output: "Azure environment", challenge: "Permissions. Managed identities replace stored keys, each with the narrowest role that works.",
      project: "Data Factory has a broader role on the workspace than production should allow. The repository says so." },
    { id: "gha", name: "GitHub Actions", role: "Continuous integration", kind: "platform", logo: "githubactions",
      does: "Runs four jobs on every push: unit tests, Terraform checks, bundle checks and an end-to-end run.", why: "A pipeline that passes once can still duplicate data on the second run.",
      input: "Each push", output: "Pass or fail", challenge: "Proving that reruns are safe without a cloud bill. CI uses a small PostgreSQL service instead.",
      project: "The whole pipeline runs twice, and CI fails if any Gold or quarantine count changes." },
  ],
};

export const bankingArchitecture: Architecture = {
  label: "Banking CDC pipeline architecture",
  perRow: 6,
  platform: [],
  steps: [
    { id: "faker", name: "Python Faker", role: "Data generator", kind: "ingest", logo: "python",
      does: "Generates synthetic banking activity and writes it to the source database.", why: "Real banking data cannot be used in a personal project. Generated data is safe to run and easy to repeat.",
      input: "Generation settings", output: "Inserts and updates", challenge: "Only updates and deletes show whether CDC works, so inserting rows is not enough.",
      project: "The generator in data-generator/ feeds customers, accounts and transactions.", record: "UPDATE accounts\nSET balance = 1180.00\nWHERE account_id = 1042;" },
    { id: "postgres", name: "PostgreSQL", role: "Source database", kind: "ingest", logo: "postgresql",
      does: "Plays the operational bank and records each change in its write-ahead log.", why: "Logical replication gives CDC tools a reliable feed of changes.",
      input: "SQL writes", output: "Write-ahead log entries", challenge: "Reading changes without adding queries to a busy database.",
      project: "Constraints in postgres/schema.sql reject bad rows at the source.", record: "account_id | balance\n-----------+---------\n      1042 | 1180.00" },
    { id: "debezium", name: "Debezium", role: "Change data capture", kind: "ingest", logo: "debezium",
      does: "Reads the write-ahead log and turns each row change into an event.", why: "The log contains updates and deletes that polling can miss.",
      input: "Write-ahead log", output: "Change events", challenge: "Amounts arrived as text like “AK3n”, because decimals are encoded as bytes by default.",
      project: "The connector now sends decimals as strings, and dbt casts them once.", record: '{ "op": "u",\n  "before": { "balance": "1250.00" },\n  "after":  { "balance": "1180.00" } }' },
    { id: "kafka", name: "Apache Kafka", role: "Event stream", kind: "ingest", logo: "kafka",
      does: "Stores change events in durable topics until consumers read them.", why: "It separates capture from loading. A consumer can stop and carry on from its last position.",
      input: "Change events", output: "Topic messages", challenge: "The broker kept exiting after quick restarts, until health checks and a restart policy were added.",
      project: "One topic per table, on a single local broker.", record: "topic  accounts\nkey    1042\nvalue  { op: u, before, after }" },
    { id: "consumer", name: "Python Consumer", role: "Stream to file", kind: "process", logo: "python",
      does: "Groups events until it has 500 records or 10 seconds have passed, then writes a Parquet file.", why: "Custom code keeps batching and offsets explicit, and it can be unit tested.",
      input: "Topic messages", output: "Parquet batches", challenge: "Storage can fail in the middle of a batch. Offsets are committed only after the upload, so nothing is skipped.",
      project: "With MinIO stopped mid-stream, the consumer rewound, and the counts matched after recovery.", record: "batch  [ event, event, event ]\nwrite  accounts.parquet" },
    { id: "minio", name: "MinIO", role: "Object storage", kind: "store", logo: "minio",
      does: "Holds the Parquet files between the stream and the warehouse.", why: "It offers an S3-compatible API that runs locally, and files can be loaded again if a later step fails.",
      input: "Parquet batches", output: "Stored files", challenge: "New files stopped loading at 1,000, because the listing call returns results in pages.",
      project: "Files are partitioned by event date, and the load now reads every page.", record: "op | account_id | balance\n---+------------+---------\n u |       1042 | 1180.00" },
    { id: "airflow", name: "Apache Airflow", role: "Orchestration", kind: "process", logo: "airflow",
      does: "Checks for new files every minute, loads them, then triggers dbt.", why: "Loads need retries, dependencies and a visible history.",
      input: "New Parquet files", output: "Load into Snowflake", challenge: "A failed file must not be forgotten. The task fails before the watermark moves, so the next run finds it again.",
      project: "The load DAG publishes a Dataset, so dbt runs when data arrives and not on a clock.", record: "find new files\n  → load to RAW\n  → mark as done" },
    { id: "raw", name: "Snowflake RAW", role: "Raw warehouse layer", kind: "store", logo: "snowflake",
      does: "Keeps every change record, append-only, before any business logic.", why: "Models can be rebuilt from raw history without going back to the source.",
      input: "Parquet files", output: "Raw change tables", challenge: "Loading the same file twice. Snowflake's load history skipped all 280 files when they were offered again.",
      project: "The 56-second median latency is measured to this point, for live changes.", record: "op | account_id | balance | loaded_at\n---+------------+---------+----------\n u |       1042 | 1180.00 | 10:00:56" },
    { id: "dbt", name: "dbt", role: "Transform and test", kind: "process", logo: "dbt",
      does: "Finds the latest version of each row, removes deleted ones and builds tested models.", why: "Transformations live in version-controlled SQL with tests beside them.",
      input: "Raw change tables", output: "Tested models", challenge: "Every version of a row has the same created date, so changes are ordered by log position instead.",
      project: "49 data tests run on every build. Snapshots keep customer history with SCD Type 2.", record: "select account_id, balance\nfrom latest_change_per_account\n-- tests: unique, not_null" },
    { id: "marts", name: "Analytics Marts", role: "Star schema", kind: "serve", logo: "snowflake",
      does: "Present facts and dimensions shaped around the questions people ask.", why: "Joins and definitions are settled once, so reports stay consistent.",
      input: "Tested models", output: "Analytics-ready tables", challenge: "Balances change with nearly every transaction, so their history has its own fact table.",
      project: "Two customers named Steven Smith were once merged in a chart. Labels now include the ID.", record: "account | current_balance\n--------+----------------\n   1042 |         1180.00" },
    { id: "powerbi", name: "Power BI", role: "Reporting", kind: "serve", logo: "powerbi",
      does: "Lets people explore the marts through six report pages.", why: "Readers get filters and visuals without writing SQL.",
      input: "Analytics-ready tables", output: "Dashboards", challenge: "Import mode means a report is only as fresh as its last refresh, so one page shows pipeline freshness.",
      project: "It connects through a read-only role that can see only the marts.", record: "Current balance\n1,180.00" },
  ],
};
