import type { Section, Shot } from "./types";

const shot = (file: string, alt: string, caption: string, width = 2434, height = 1367): Shot => ({ src: `/projects/banking/${file}.png`, width, height, alt, caption });

const repo = "https://github.com/neeleshksingh/Banking-CDC-Pipeline/blob/main";
const consumerTests = `${repo}/tests/test_consumer.py`;
const loadTests = `${repo}/tests/test_minio_to_snowflake_dag.py`;

export const banking: Section[] = [
  {
    id: "overview", title: "Overview",
    blocks: [{ kind: "text", body: [
      "Every insert, update and delete in a PostgreSQL banking database is captured from its write-ahead log, streamed through Kafka, stored as Parquet and loaded into Snowflake. dbt then builds tested models, and a six-page Power BI report reads them.",
      "It is near-real-time, built from micro-batches. It is not streaming analytics. The data comes from Python Faker, so there are no real customers in it.",
    ] }],
  },
  {
    id: "problem", title: "The problem",
    blocks: [{ kind: "text", body: [
      "Analysts need the history of what changed, not only the current state. Querying a live banking database for that adds load to it, and a nightly snapshot misses every change that was overwritten during the day.",
      "Once changes are streamed, harder questions follow. What happens when storage goes down in the middle of a batch, when a file is loaded twice, or when an update arrives late?",
    ] }],
  },
  { id: "architecture", title: "Architecture", wide: true, intro: "Eleven components, from a changed row to a chart. Step through to see what each one receives and passes on.", blocks: [{ kind: "visual", id: "banking-map" }] },
  {
    id: "data-flow", title: "End-to-end data flow",
    blocks: [
      { kind: "flow", steps: [
        { name: "Commit", detail: "A row changes in PostgreSQL. Debezium reads it from the log in under a second.", stage: "source" },
        { name: "Batch", detail: "The consumer groups events until it has 500 records or 10 seconds have passed.", stage: "source" },
        { name: "Land", detail: "Each batch becomes a Parquet file in MinIO, partitioned by event date.", stage: "process" },
        { name: "Load", detail: "Airflow checks for new files every minute and copies them into Snowflake RAW.", stage: "process" },
        { name: "Model", detail: "A successful load triggers dbt, which builds and tests staging, snapshots and marts.", stage: "process" },
        { name: "Report", detail: "Power BI imports the marts through a read-only role, on its own schedule.", stage: "insight" },
      ] },
    ],
  },
  {
    id: "capture", title: "Capturing changes",
    blocks: [
      { kind: "text", body: ["Debezium follows PostgreSQL's write-ahead log through a replication slot, limited to three tables: customers, accounts and transactions. Each insert, update and delete becomes one event with the row before and after the change."] },
      { kind: "points", items: [
        { title: "Exact money", body: "Decimals travel as strings and are cast once, in dbt. Nothing is rounded on the way." },
        { title: "Deletes included", body: "A delete arrives as an event with the last version of the row, so the warehouse can remove it too." },
      ] },
    ],
  },
  {
    id: "kafka", title: "From Kafka to object storage",
    blocks: [
      { kind: "text", body: ["A Python consumer reads one topic per table and writes a Parquet file at 500 records or 10 seconds, whichever comes first. Each row also carries its log position, topic, partition and offset, which later steps use for ordering and for tracing problems."] },
      { kind: "compare", before: { title: "Commit, then upload", body: "If storage fails after the commit, Kafka believes the events are done. They are lost." }, after: { title: "Upload, then commit", body: "If storage fails, the consumer rewinds and tries again. Some events may arrive twice, and staging removes the repeats." } },
    ],
  },
  {
    id: "loading", title: "Orchestration and loading", intro: "Airflow checks for new files every minute, and does not wake Snowflake when there are none.",
    blocks: [{ kind: "flow", steps: [
      { name: "Discover", detail: "List every page of files changed since the watermark, minus ten minutes.", stage: "source" },
      { name: "Stage", detail: "PUT sends each file to Snowflake. MinIO runs locally, so Snowflake cannot collect the files itself.", stage: "process" },
      { name: "Copy", detail: "COPY INTO appends to RAW. Files already in the load history are skipped.", stage: "process" },
      { name: "Check", detail: "Any file that did not load fails the task before the watermark moves.", stage: "process" },
      { name: "Announce", detail: "The new data is published as a Dataset, which starts the dbt build.", stage: "insight" },
    ] }],
  },
  {
    id: "modeling", title: "Modeling with dbt",
    blocks: [
      { kind: "table", caption: "From raw events to a star schema", head: ["Layer", "Models"], rows: [
        ["Staging", "Latest version of each customer, account and transaction, without deleted rows"], ["Snapshots", "Customer and account history, SCD Type 2"], ["Dimensions", "Customers, accounts, their histories, and date"], ["Facts", "Transactions, and account balance changes"], ["Monitoring", "Change events and pipeline freshness"],
      ] },
      { kind: "text", body: ["A snapshot records a change at the moment dbt sees it, not when it happened in PostgreSQL. At this refresh rate the two are close, but they are not the same."] },
    ],
  },
  {
    id: "reliability", title: "Failure and recovery tests", wide: true, intro: "What I made fail, what unit tests cover, and what is not proven yet.",
    blocks: [
      { kind: "checks", items: [
        { failure: "Storage stops while events are flowing", handling: "The consumer does not commit. It rewinds and tries again. Source and warehouse counts matched after recovery.", status: "live", href: `${repo}/docs/RUNBOOK.md#failure-test-nothing-is-lost-when-minio-is-down` },
        { failure: "Files already loaded are offered again", handling: "With the watermark deleted, all 280 files were offered a second time. Snowflake skipped every one.", status: "live", href: `${repo}/docs/RUNBOOK.md#idempotency-test-re-loading-does-not-duplicate` },
        { failure: "An upload to storage fails", handling: "Kafka offsets stay uncommitted and the same events are read again.", status: "unit", href: consumerTests },
        { failure: "An event has no row in it", handling: "Nothing is written, and the offset still moves on, so the consumer does not get stuck.", status: "unit", href: consumerTests },
        { failure: "A file fails to stage or load", handling: "The task fails and names the file. The watermark does not move, so Airflow can retry.", status: "unit", href: loadTests },
        { failure: "Airflow retries after the load had worked", handling: "Snowflake reports nothing new to load. The run passes and the watermark moves.", status: "unit", href: loadTests },
        { failure: "A file finishes uploading late", handling: "Each run looks back ten minutes past the watermark and picks it up.", status: "unit", href: loadTests },
        { failure: "The consumer crashes after the upload, before the commit", handling: "The batch would be read and stored again, and staging keeps one version of each row.", status: "designed" },
        { failure: "An older event arrives after a newer one", handling: "Staging picks the latest version by PostgreSQL log position, not by arrival time.", status: "designed" },
        { failure: "Kafka reassigns partitions between consumers", handling: "The project runs a single consumer and has no code for this case.", status: "gap" },
        { failure: "A source table changes its columns", handling: "There is no schema registry or automatic check.", status: "gap" },
      ] },
      { kind: "fixes", items: [
        { symptom: "Amounts arrived as text like “AK3n”", cause: "Debezium encodes decimals as base64 bytes by default.", fix: "Set decimal handling to string and cast once, in staging." },
        { symptom: "New files stopped loading", cause: "The storage listing call returns 1,000 keys a page.", fix: "Use a paginator to read every page." },
        { symptom: "Two different people became one customer", cause: "Two customers named Steven Smith were grouped by name.", fix: "Label customers with name and ID." },
      ] },
    ],
  },
  {
    id: "quality", title: "Data quality",
    blocks: [
      { kind: "stats", items: [
        { value: "49", label: "dbt data tests", note: "46 generic and 3 written for this project" },
        { value: "45", label: "Python unit tests", note: "run against fakes, with no services needed" },
        { value: "92%", label: "test coverage", note: "of the consumer and the load DAG" },
      ] },
      { kind: "text", body: ["PostgreSQL constraints reject bad rows at the source, and dbt tests check keys, relationships and accepted values in the warehouse. GitHub Actions runs linting, unit tests and a dbt parse on every push, without needing any credentials."] },
    ],
  },
  {
    id: "monitoring", title: "Monitoring",
    blocks: [{ kind: "points", items: [
      { title: "Freshness and latency", body: "A monitoring table holds event counts, the newest event times and the load latency for each source table." },
      { title: "Late data", body: "dbt warns when a source is more than 30 minutes old, and marks it as an error after 24 hours. The build still runs." },
      { title: "Visible in the report", body: "The Pipeline Health page in Power BI shows freshness, latency and quality checks." },
      { title: "No alerts yet", body: "Airflow retries a failed load once, after a minute. After that, someone has to look. Nothing sends a message." },
    ] }],
  },
  {
    id: "performance", title: "Performance", intro: "The 56 seconds runs from the PostgreSQL commit to the row landing in Snowflake RAW. It is not the time to a refreshed dashboard.",
    blocks: [
      { kind: "table", caption: "Measured latency, commit to Snowflake RAW", head: ["Workload", "Median", "95th percentile"], rows: [["Live changes", "56 s", "68 s"], ["Bulk backfill, about 119,000 events", "98 s", "159 s"]], numeric: [1, 2] },
      { kind: "text", body: ["The dbt build takes about 17 seconds more. In three single-row tests, a change reached the analytics tables in 54 to 60 seconds. Power BI uses Import mode, so the report updates at its next scheduled refresh."] },
    ],
  },
  {
    id: "dashboard", title: "Power BI dashboard", wide: true, intro: "Six pages and 49 DAX measures on a star schema. One page covers the pipeline itself: freshness, latency and quality checks.",
    blocks: [{ kind: "shots", items: [
      shot("01-overview", "Banking Overview page with transaction value, count, balance and failure rate, a daily trend, and top customers", "Overview: headline measures, daily trend and top customers", 2435, 1358),
      shot("05-pipeline-health", "Pipeline Health page with freshness status, ingest latency, events per load day, and raw events against mart rows", "Pipeline health. The latency here includes bulk backfills, so it is higher than the live figure", 2431, 1366),
      shot("06-customer-detail-scd2", "Customer Detail page showing three versions of one customer's email with valid-from and valid-to times", "Customer detail: three versions of one email address, kept by SCD Type 2", 2434, 1369),
      shot("07-star-schema-model", "Power BI model view with a transactions fact table joined to date, account and customer dimensions", "The star schema in Power BI, with pipeline monitoring tables beside it", 1676, 1035),
    ] }],
  },
  {
    id: "results", title: "Results",
    blocks: [{ kind: "points", items: [
      { title: "Counts match the source", body: "Once the pipeline is idle, each mart has as many rows as PostgreSQL." },
      { title: "Reports match SQL", body: "The Power BI headline figures equal the same numbers recomputed directly in Snowflake." },
      { title: "Nothing lost in an outage", body: "Storage was stopped mid-stream, and the counts still matched after recovery." },
      { title: "Nothing doubled on a reload", body: "280 files were offered again, and all 280 were skipped." },
    ] }],
  },
  {
    id: "decisions", title: "Key engineering decisions",
    blocks: [{ kind: "decisions", items: [
      { title: "Commit Kafka offsets only after the upload", why: "Auto-commit is off. If MinIO is unavailable, the consumer rewinds to the first unsaved offset and tries again, so no event is skipped.", cost: "Events can be delivered twice, so later steps must handle repeats." },
      { title: "Order changes by log position, not by time", why: "Staging picks the latest version of each key by PostgreSQL LSN, then Kafka offset. Clocks can tie or drift. The log cannot.", cost: "Position metadata has to travel with every record." },
      { title: "Keep balance out of the SCD2 snapshot", why: "Balances change with nearly every transaction. Versioning the whole account each time would bloat the dimension, so balance history has its own fact table.", cost: "Balance history needs a join to a second table." },
      { title: "Trigger dbt from the data, not the clock", why: "The load publishes an Airflow Dataset. dbt runs when new rows exist, and stays idle when they don't.", cost: "The two DAGs are linked through that Dataset." },
    ] }],
  },
  {
    id: "learnings", title: "Technical learnings",
    blocks: [
      { kind: "points", items: [
        { title: "At-least-once is enough if loading is idempotent", body: "Accepting repeats and removing them later was simpler than trying to deliver each event exactly once." },
        { title: "Say what a latency figure covers", body: "Commit to RAW, commit to marts and commit to dashboard are three different numbers." },
      ] },
      { kind: "text", body: ["Known limits: a single Kafka broker, no schema registry, and no automated end-to-end test. A permanently corrupt file would block its table until someone steps in."] },
    ],
  },
];
