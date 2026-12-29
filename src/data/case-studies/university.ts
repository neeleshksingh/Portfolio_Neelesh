import type { Section, Shot } from "./types";

const shot = (file: string, width: number, height: number, alt: string, caption: string): Shot => ({ src: `/projects/university/${file}.png`, width, height, alt, caption });

export const university: Section[] = [
  {
    id: "overview", title: "Overview",
    blocks: [{ kind: "text", body: [
      "This lakehouse takes a university's operational data from PostgreSQL to tested, dimensional tables on Azure Databricks. Three dashboards then answer questions about attendance, fees and exam results.",
      "The Northfield Institute of Technology is fictional and all of its data is synthetic, generated from a fixed seed. The Azure deployment is real: I ran the pipeline there and compared the results with my local run.",
    ] }],
  },
  {
    id: "problem", title: "Problem and objectives",
    blocks: [
      { kind: "text", body: ["Who is below the 75% attendance needed to sit an exam? Which fees are overdue, and for how long? The answers sit across 18 operational tables that change every day, and reporting straight from them is slow and easy to get wrong."] },
      { kind: "points", items: [
        { title: "Load only what changed", body: "Include rows that arrive late." },
        { title: "Make every step safe to repeat", body: "Running twice must never count twice." },
        { title: "Never hide a bad row", body: "Keep it, with the reason it was rejected." },
        { title: "Preserve history", body: "Past results stay with the program the student was in then." },
      ] },
    ],
  },
  { id: "architecture", title: "Architecture", wide: true, intro: "Seven steps carry the data. Four platform services run, govern, build and check it.", blocks: [
    { kind: "visual", id: "university-map" },
    { kind: "shots", items: [shot("architecture", 1440, 1800, "Architecture diagram from the repository: PostgreSQL and an incremental extract feed ADLS Gen2, then Bronze, Silver, Gold and dashboards, with Data Factory, Unity Catalog, Key Vault, managed identities and CI around them", "The original diagram from the repository")] },
  ] },
  {
    id: "ingestion", title: "End-to-end ingestion", intro: "A control table remembers how far each source table has been read.",
    blocks: [{ kind: "flow", steps: [
      { name: "Fix the upper bound", detail: "The newest update time is read first. Rows that change during the copy fall into the next run.", stage: "source" },
      { name: "Look back a day", detail: "Reading starts one day before the last watermark, to catch transactions that committed late.", stage: "source" },
      { name: "Write Parquet", detail: "Rows are streamed in chunks of 200,000, with types taken from the schema and not guessed.", stage: "source" },
      { name: "Move the watermark", detail: "Only after success. A crash means the rows are copied again, and never lost.", stage: "process" },
      { name: "Append to Bronze", detail: "Each delivery is stored as it arrived. A batch ID that is already loaded is skipped.", stage: "process" },
    ] }],
  },
  {
    id: "medallion", title: "Bronze, Silver and Gold",
    blocks: [
      { kind: "table", caption: "What each layer promises", head: ["Layer", "What happens", "What you can rely on"], rows: [
        ["Bronze", "Append raw batches with source file and load time", "Every delivery is kept unchanged, so a row can appear more than once"],
        ["Silver", "Latest version per key, trimmed text, consistent casing, quality rules, MERGE", "One trusted row per record"],
        ["Gold", "Dimensions, facts and marts", "Ready for a report"],
      ] },
      { kind: "code", caption: "The guard that stops an old batch from undoing newer data (from silver.py)", code: "storage.delta_table(spark, \"silver\", name).alias(\"t\")\n  .merge(changes.alias(\"s\"), f\"t.{key} = s.{key}\")\n  .whenMatchedUpdateAll(condition=\"s.updated_at > t.updated_at\")\n  .whenNotMatchedInsertAll()\n  .execute()" },
    ],
  },
  {
    id: "quality", title: "Data quality and quarantine",
    blocks: [
      { kind: "text", body: ["Six row-level rules either warn or reject. A rejected row goes to a quarantine table with the rule it broke, so nothing disappears silently. Bigger problems, such as null or duplicate keys or a full load at under half its usual size, stop the run before anything is merged."] },
      { kind: "table", caption: "The six rules", head: ["Rule", "On failure"], rows: [
        ["Attendance is for a student registered in that class", "Reject"], ["Marks are not above the maximum", "Reject"], ["A successful payment has a positive amount", "Reject"],
        ["A student has an email", "Warn"], ["A student's phone is a valid mobile number", "Warn"], ["A faculty member has an email", "Warn"],
      ] },
      { kind: "stats", items: [{ value: "1,475", label: "attendance rows quarantined", note: "Exactly the orphans injected into the clean seed of 3,963,845 rows" }, { value: "0", label: "duplicates in Silver", note: "after the same 6,442-row batch was delivered twice" }] },
    ],
  },
  {
    id: "modeling", title: "Dimensional modeling", intro: "A star schema: four facts share the same dimensions.",
    blocks: [
      { kind: "table", caption: "14 Gold tables", head: ["Type", "Tables"], rows: [
        ["Dimensions", "Student, program, course, faculty, term, fee component, date"], ["Facts", "Attendance, exam result, payment, fee invoice"], ["Marts", "Attendance eligibility, fee aging, course results"],
      ] },
      { kind: "text", body: ["The student dimension keeps history with SCD Type 2. When a student changes program, status, city or state, a new version starts and the old one ends. Every fact joins to the version that was valid on the day of the event."] },
    ],
  },
  {
    id: "infrastructure", title: "Cloud infrastructure", intro: "Terraform creates 18 Azure resources, and can remove them all again.",
    blocks: [
      { kind: "points", items: [
        { title: "Azure Databricks", body: "Runs Bronze, Silver and Gold as three serverless tasks. An Asset Bundle deploys the job together with its code." },
        { title: "ADLS Gen2", body: "Stores the lake, with one container per layer." },
        { title: "Data Factory", body: "Finds the job by name and runs it. A daily trigger exists, and is paused to save credit." },
        { title: "Managed identities and Key Vault", body: "Services sign in as themselves, so no keys or passwords sit in code, configuration or Git." },
      ] },
      { kind: "shots", items: [
        shot("adf-pipeline", 1063, 493, "Azure Data Factory pipeline: find job, check that one job exists, then run the medallion job", "The Data Factory pipeline"),
        shot("azure-job-run-success", 793, 114, "Databricks job run on Azure with bronze, silver and gold all succeeded", "A normal run on Azure"),
      ] },
    ],
  },
  {
    id: "challenges", title: "Engineering challenges",
    blocks: [
      { kind: "fixes", items: [
        { symptom: "Deleted students disappeared from reports", cause: "Closing their record left later payments with nothing to join to, and hid money they still owed.", fix: "Deletion is now a tracked attribute that creates a new version." },
        { symptom: "Azure ran outdated code, twice", cause: "The job read a workspace folder that had to be updated by hand.", fix: "A bundle now deploys the job and its code as one unit." },
        { symptom: "A redeployed job gets a new ID", cause: "Any trigger that stores the old ID would stop working.", fix: "Data Factory looks the job up by name at run time." },
      ] },
      { kind: "compare", before: { title: "Counting payments only", body: "When a payment row was quarantined, its invoice looked unpaid. About 449 paid invoices, worth ₹1.14 crore, appeared as outstanding." }, after: { title: "Trusting the invoice status", body: "A bad payment row is a quality issue to report, not proof of debt. Invoices the source marks as paid are now left out of fee aging." }, note: "Synthetic data. The amount shows the size of the reporting error, not real money." },
    ],
  },
  {
    id: "reliability", title: "Reliability and safe reruns", wide: true, intro: "Silver was made to fail on purpose. Gold did not run, so it could not be built from bad data.",
    blocks: [
      { kind: "shots", items: [shot("job-run-failure", 1142, 257, "Databricks job run: bronze succeeded, silver failed after two attempts, gold marked upstream failed", "The forced failure: Silver was retried once, then Gold was held back")] },
      { kind: "table", caption: "What happens when data repeats", head: ["Layer", "The same batch ID again", "The same rows delivered again"], rows: [
        ["Bronze", "Skipped", "Kept, because it is an append-only history"],
        ["Silver", "No change", "Merged into one row per record"],
        ["Gold", "No change", "Built from Silver, so each record counts once"],
      ] },
      { kind: "text", body: ["So reruns are idempotent in Silver and Gold. Bronze can hold the same row more than once, and that is intended."] },
      { kind: "points", items: [
        { title: "Tested with a duplicate delivery", body: "I delivered a 6,442-row batch twice. Bronze kept both copies, 12,884 rows. Silver merged them into 6,438, with no duplicates." },
        { title: "Quarantine does not grow on reruns", body: "Bad rows are merged on table, key and rule, so reading them again adds nothing." },
      ] },
    ],
  },
  {
    id: "delivery", title: "CI/CD", wide: true, intro: "Every push runs four jobs. The last one builds the whole lakehouse at a tenth of the scale, twice, and fails if any Gold or quarantine count changes.",
    blocks: [{ kind: "shots", items: [shot("li-ci-green", 1134, 658, "GitHub Actions run with tests, terraform, bundle and end-to-end jobs all passing", "GitHub Actions: tests, Terraform, bundle and end-to-end")] }],
  },
  {
    id: "dashboards", title: "Dashboards", wide: true, intro: "Three Databricks dashboards, each reading one Gold mart. The definitions are stored in the repository as code.",
    blocks: [{ kind: "shots", items: [
      shot("dashboard-attendance", 1120, 1339, "Attendance eligibility dashboard with share below 75 percent by term and student status, and a list of at-risk students", "Attendance eligibility: who can still recover before exams"),
      shot("dashboard-fee-aging", 1124, 1064, "Fee aging dashboard with outstanding amounts by age bucket and fee type, and the oldest unpaid invoices", "Fee aging: what is owed, and for how long"),
      shot("dashboard-course-results", 1124, 1064, "Course results dashboard with pass rates and average scores by exam type, and the lowest pass rates", "Course results: pass rates by exam type and course"),
    ] }],
  },
  {
    id: "results", title: "Verified results", intro: "The same data went through the same code on my machine and on Azure. Only a catalog parameter changed.",
    blocks: [
      { kind: "table", caption: "Row counts after the same data ran in both places", head: ["Gold table", "Local", "Azure"], numeric: [1, 2], rows: [
        ["fact_attendance", "3,981,184", "3,981,184"], ["fact_exam_result", "230,393", "230,393"], ["fact_payment", "92,274", "92,274"], ["fact_fee_invoice", "87,796", "87,796"],
        ["dim_student (current)", "5,717", "5,717"], ["mart_attendance_eligibility", "121,275", "121,275"], ["mart_fee_aging", "9,891", "9,891"], ["mart_course_results", "1,915", "1,915"],
      ] },
      { kind: "stats", items: [{ value: "~9 min", label: "for a full run", note: "Bronze, Silver and Gold on serverless compute" }, { value: "18", label: "Azure resources in Terraform" }] },
    ],
  },
  {
    id: "performance", title: "Performance so far", intro: "What I recorded, and what I have not measured yet.",
    blocks: [
      { kind: "table", caption: "How the pipeline runs today", head: ["What", "Value"], rows: [
        ["Full run on Azure", "About 9 minutes for Bronze, Silver and Gold, on serverless compute"],
        ["Largest table", "3,981,184 attendance rows"],
        ["Storage", "Parquet extracts, then Delta tables"],
        ["Join to student history", "Broadcast join: the small student table is sent to every worker"],
        ["Shuffle partitions", "8 in local runs, instead of Spark's default of 200"],
        ["Caching", "Changed rows are cached in Silver, in local runs only"],
      ] },
      { kind: "text", body: ["I have not measured the dataset in GB, the local run time, file sizes or data skew, and I have not run a before-and-after tuning test. These figures show that the pipeline is correct, not that Spark is tuned."] },
    ],
  },
  {
    id: "decisions", title: "Decisions and trade-offs",
    blocks: [{ kind: "decisions", items: [
      { title: "Watermarks instead of change data capture", why: "The source marks deletions instead of removing rows, so an update time finds every change. It needs no Kafka or Debezium.", cost: "Changes that arrive more than a day late fall outside the lookback and are missed." },
      { title: "One codebase for local and cloud", why: "A single storage module decides where tables live. Development stays fast and free, and the same code runs on Databricks.", cost: "Platform-specific features have to stay behind that module." },
      { title: "Take “today” from the data", why: "Fee aging uses the latest date in the data, so a rerun gives the same answer on any day.", cost: "The report is only as current as the last load." },
      { title: "Keep the source database local", why: "It costs nothing to run, and extracts are uploaded to the lake.", cost: "Azure cannot pull new data by itself. Production would use a cloud database or an integration runtime." },
    ] }],
  },
  {
    id: "lessons", title: "Lessons learned",
    blocks: [{ kind: "points", items: [
      { title: "A rerun is the real test", body: "Most data bugs stay hidden on the first run. Running twice in CI finds them early." },
      { title: "Missing data is not a fact", body: "A quarantined payment says something about the row, not about the student." },
      { title: "Deploy code and job together", body: "If they can drift apart, they will." },
      { title: "Known gaps", body: "Attendance that arrives more than a day before its registration stays in quarantine. Rechecking those rows is the next improvement." },
    ] }],
  },
];
