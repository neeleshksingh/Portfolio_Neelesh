export type ArchitectureNode = {
  id: string;
  name: string;
  role: string;
  zone?: "Capture" | "Land" | "Load" | "Serve";
  does: string;
  why: string;
  input: string;
  output: string;
  /** The same change, as it might look at this hop. Illustrative values only. */
  record?: string;
};

export const architecture: ArchitectureNode[] = [
  {
    id: "faker", name: "Python Faker", role: "Data generator", zone: "Capture",
    does: "Generates synthetic banking activity and writes it to the source database.",
    why: "Real banking data cannot be used in a personal project. Generated data makes the pipeline safe to run and easy to repeat.",
    input: "Generation settings", output: "Inserts and updates in PostgreSQL",
    record: "UPDATE accounts\nSET balance = 1180.00\nWHERE account_id = 1042;",
  },
  {
    id: "postgres", name: "PostgreSQL", role: "Source database", zone: "Capture",
    does: "Plays the operational banking database and records each change in its write-ahead log.",
    why: "It is a widely used transactional database, and its logical replication gives CDC tools a reliable feed of changes.",
    input: "SQL writes", output: "Write-ahead log entries",
    record: "account_id | balance\n-----------+---------\n      1042 | 1180.00",
  },
  {
    id: "debezium", name: "Debezium", role: "Change data capture", zone: "Capture",
    does: "Reads the write-ahead log and turns each row change into an event.",
    why: "Reading the log captures updates and deletes that polling can miss, without repeatedly querying the source tables.",
    input: "Write-ahead log", output: "Change events",
    record: '{ "op": "u",\n  "before": { "balance": "1250.00" },\n  "after":  { "balance": "1180.00" } }',
  },
  {
    id: "kafka", name: "Apache Kafka", role: "Event stream", zone: "Capture",
    does: "Stores change events in ordered, durable topics until consumers read them.",
    why: "It separates capture from processing. A consumer can stop, restart and carry on from its last position.",
    input: "Change events", output: "Ordered topic messages",
    record: "topic  accounts\nkey    1042\nvalue  { op: u, before, after }",
  },
  {
    id: "consumer", name: "Python Consumer", role: "Stream to file", zone: "Land",
    does: "Reads messages from Kafka, batches them and writes Parquet files.",
    why: "Custom code keeps batching and file layout explicit, and it can be unit tested. Consumer and load DAG coverage is 92%.",
    input: "Topic messages", output: "Parquet batches",
    record: "batch  [ event, event, event ]\nwrite  accounts.parquet",
  },
  {
    id: "minio", name: "MinIO", role: "Object storage, Parquet", zone: "Land",
    does: "Holds the Parquet files as a landing zone between streaming and the warehouse.",
    why: "It offers an S3-compatible API that runs locally, and Parquet keeps types and compresses well. Files can be loaded again if a later step fails.",
    input: "Parquet batches", output: "Stored Parquet objects",
    record: "op | account_id | balance\n---+------------+---------\n u |       1042 | 1180.00",
  },
  {
    id: "airflow", name: "Apache Airflow", role: "Orchestration", zone: "Load",
    does: "Runs the load DAG that moves landed files into Snowflake.",
    why: "Loads need scheduling, retries and a visible run history. A DAG makes each step and its dependencies explicit.",
    input: "Parquet objects in MinIO", output: "Load into Snowflake RAW",
    record: "find new files\n  → load to RAW\n  → mark as done",
  },
  {
    id: "raw", name: "Snowflake RAW", role: "Raw warehouse layer", zone: "Load",
    does: "Keeps change records in the warehouse before any business logic is applied.",
    why: "Keeping raw history means models can be rebuilt without going back to the source. The 56-second median latency is measured to this point.",
    input: "Parquet files", output: "Raw change tables",
    record: "op | account_id | balance | loaded_at\n---+------------+---------+----------\n u |       1042 | 1180.00 | 10:00:56",
  },
  {
    id: "dbt", name: "dbt", role: "Transform and test", zone: "Serve",
    does: "Builds clean models from raw change records and tests the results.",
    why: "Transformations live in version-controlled SQL with dependencies and tests beside them. The project has 49 data tests.",
    input: "Raw change tables", output: "Tested models",
    record: "select account_id, balance\nfrom latest_change_per_account\n-- tests: unique, not_null",
  },
  {
    id: "marts", name: "Analytics Marts", role: "Modeled tables", zone: "Serve",
    does: "Present business-ready tables shaped around analytical questions.",
    why: "Reports stay simple and consistent when joins and definitions are settled once, upstream.",
    input: "Tested models", output: "Analytics-ready tables",
    record: "account | current_balance\n--------+----------------\n   1042 |         1180.00",
  },
  {
    id: "powerbi", name: "Power BI", role: "Reporting", zone: "Serve",
    does: "Lets people explore the marts through interactive reports.",
    why: "It connects to Snowflake directly and gives readers filters and visuals without writing SQL.",
    input: "Analytics-ready tables", output: "Dashboards",
    record: "Current balance\n1,180.00",
  },
];
