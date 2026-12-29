import type { Section } from "./types";

export const skypoints: Section[] = [
  {
    id: "overview", title: "Overview",
    blocks: [{ kind: "text", body: [
      "An ETL for an airline loyalty program. It takes pipe-delimited member files, validates each record, keeps the latest version of each member, and splits the result into one table per country.",
      "I built it for a data engineering technical assessment. The rules were written test-first in Python and then implemented as set-based SQL for Snowflake.",
    ] }],
  },
  {
    id: "problem", title: "The problem",
    blocks: [
      { kind: "text", body: ["The files look simple, but the source data has dates with missing digits, blank names, unknown countries, an extra column, and members who move between countries. The worst cases don't fail. They load as a wrong value that looks right."] },
      { kind: "table", caption: "Provided members that could not be read safely", head: ["Record", "Why it was held back"], rows: [
        ["Australia, row 2", "Enrollment date is not a valid date"], ["India, row 1", "Birth date has more than one reading"],
        ["India, row 2", "Enrollment and last flight dates have more than one reading"], ["USA, row 2", "Enrollment and last flight dates have more than one reading"],
      ] },
    ],
  },
  { id: "detection", title: "Check a record yourself", wide: true, intro: "These are the lines from the project's sample files, with the results its code gives. Choose one to see the decision and the reason.", blocks: [{ kind: "visual", id: "record-lab" }] },
  {
    id: "rules", title: "Quarantine, never guess",
    blocks: [
      { kind: "points", items: [
        { title: "A bad record keeps its evidence", body: "The original line, file name and line number are stored with every reason it was rejected. All the problems are listed, not only the first." },
        { title: "Dates must be complete", body: "A date needs exactly eight characters and one explicit format per column. Anything else is held back." },
        { title: "Countries come from a table", body: "PHIL and AU map to ISO codes through reference data. The business can add a country without a code release." },
        { title: "Errors and warnings differ", body: "An error holds the record back. A warning lets it load and lists it for review, such as an unusually short member ID." },
      ] },
      { kind: "code", caption: "Every reason is collected in one pass (Snowflake SQL, shortened)", code: `array_construct_compact(
  iff(field_count is distinct from 10,   'WRONG_FIELD_COUNT', null),
  iff(member_name is null,               'MISSING_MEMBER_NAME', null),
  iff(enrollment_date_raw is not null
      and enrollment_date is null,       'INVALID_ENROLLMENT_DATE', null),
  iff(country_raw is not null
      and country is null,               'UNKNOWN_COUNTRY', null)
) as dq_reasons` },
    ],
  },
  {
    id: "flow", title: "How data moves",
    blocks: [{ kind: "flow", steps: [
      { name: "Raw", detail: "Each line is stored untouched, with its file name and line number.", stage: "source" },
      { name: "Staging", detail: "Lines are split, typed, mapped and checked. Each one becomes valid or rejected.", stage: "process" },
      { name: "Current members", detail: "The latest valid record wins, leaving one row per member.", stage: "process" },
      { name: "Country tables", detail: "Generated from the country list, always from the current members.", stage: "insight" },
      { name: "Redemptions", detail: "A nested JSON feed is flattened, and resent transactions are counted once.", stage: "insight" },
    ] }],
  },
  {
    id: "routing", title: "One member, one country",
    blocks: [
      { kind: "compare", before: { title: "1 January file", body: "Ravi, member 223458, is listed in India." }, after: { title: "2 January file", body: "Ravi has moved to the USA. The new record wins, so Ravi appears in the USA table and no longer in India's." }, note: "Splitting by country before picking the latest record would have left Ravi in both tables." },
      { kind: "code", caption: "Latest valid record per member (Snowflake SQL)", code: `qualify row_number() over (
  partition by member_id
  order by file_business_date desc,
           source_line_number desc,
           source_file_name desc
) = 1` },
    ],
  },
  {
    id: "consistency", title: "The same rules in two languages",
    blocks: [{ kind: "decisions", items: [
      { title: "Python is the tested specification", why: "Each rule started as a failing test. That gives a precise, runnable definition of what a valid record is.", cost: "Two implementations must be kept in step, so known differences are written down." },
      { title: "Snowflake does the set-based work", why: "Checks, deduplication and routing are single statements over whole tables, with no row-by-row loops.", cost: "The SQL is checked against sample results, not by the Python tests." },
      { title: "Use the run's business date, not today's", why: "Age and the 90-day stale flag use a fixed date, so rerunning an old file gives the same answer.", cost: "Someone has to set the date for each run." },
    ] }],
  },
  {
    id: "results", title: "Results",
    blocks: [
      { kind: "stats", items: [{ value: "61", label: "Python tests passing", note: "rerun for this page" }, { value: "4 of 9", label: "provided members quarantined", note: "each with an exact reason" }] },
      { kind: "table", caption: "Sample files, from raw line to final table", head: ["Step", "Rows"], numeric: [1], rows: [["Raw lines, including two headers", "12"], ["Staged records", "10"], ["Valid", "6"], ["Rejected", "4"], ["Current members, after the latest record wins", "5"]] },
      { kind: "text", body: ["I also broke the data on purpose, to prove that the checks which normally stay silent do speak up."] },
    ],
  },
  {
    id: "limits", title: "Scope",
    blocks: [{ kind: "text", body: ["This is an assessment submission, not a production system. The brief asked for a design that could handle billions of records a day. The SQL is written with that in mind, but I have only run it on small sample files, so I make no performance claim."] }],
  },
];

export type SampleRecord = { file: string; line: number; raw: string; status: "valid" | "rejected"; reason?: string; field?: number; explain: string };

/** Lines from the repository's data/samples, with the outcome its Python pipeline printed. */
export const samples: SampleRecord[] = [
  { file: "1 January file", line: 5, raw: "Nora|22345|20101012|20121013|PLT|Sam|ONT|CAN|03051985|A", status: "valid", explain: "Every required field is present, both dates have eight digits, and CAN is a known country." },
  { file: "1 January file", line: 4, raw: "Mateo|223459|20101012|20121013|GLD|Sam|NCR|PHIL|03051985|A", status: "valid", field: 7, explain: "PHIL is not an ISO code, but the reference table maps it to PHL." },
  { file: "2 January file", line: 3, raw: "Mike|223460|1052022|20230101|PLT|Sam|CA|USA|NULL|A", status: "rejected", reason: "INVALID_ENROLLMENT_DATE", field: 2, explain: "Seven digits cannot be read safely as a date. The missing birth date is fine, because that field is optional." },
  { file: "2 January file", line: 4, raw: "|223461|20230101|20231016|GLD|Sam|ONT|CAN|03051985|A", status: "rejected", reason: "MISSING_MEMBER_NAME", field: 0, explain: "The name is required. The record is held back instead of loading a blank." },
  { file: "2 January file", line: 5, raw: "Lena|223462|20230101|20231016|SLV|Sam|XX|XYZ|03051985|A", status: "rejected", reason: "UNKNOWN_COUNTRY", field: 7, explain: "XYZ is not in the reference table, so there is no country table it could go to." },
  { file: "2 January file", line: 6, raw: "Omar|223463|20230101|20231017|GLD|Sam|VIC|AU|90210|03051985|A", status: "rejected", reason: "MALFORMED_RECORD", field: 8, explain: "There are eleven fields where ten are expected. Reading on would put a postcode in the birth date." },
];
export const sampleFields = ["Name", "Member ID", "Enrolled", "Last flight", "Tier", "Agent", "State", "Country", "Birth date", "Active"];
