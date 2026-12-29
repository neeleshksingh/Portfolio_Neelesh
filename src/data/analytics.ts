import olist from "./olist.json";

/**
 * University figures are read from the project's Databricks dashboards, and banking latency from its README.
 * Olist results come from scripts/olist_export.py, which also stores the SQL that ran.
 */
export type Row = { label: string; value: number };
export type Study = {
  id: string;
  project: "university-analytics-lakehouse" | "ecommerce-sales-analytics" | "banking-cdc-pipeline";
  question: string;
  finding: string;
  /** What someone could decide with it. */
  means: string;
  method: string;
  /** Case study section with the full explanation. */
  section: string;
  rows: Row[];
  chart: "bar" | "ranked";
  columns: [string, string];
  unit: string;
  prefix?: string;
  domain?: [number, number];
  ticks?: number[];
  decimals?: number;
  sql?: string;
};
export const show = (s: Study, v: number) => `${s.prefix ?? ""}${v.toFixed(s.decimals ?? 0)}${s.unit}`;

export const sources: { project: Study["project"]; label: string; note: string }[] = [
  { project: "university-analytics-lakehouse", label: "University lakehouse", note: "Synthetic data" },
  { project: "ecommerce-sales-analytics", label: "E-commerce", note: "Real public data" },
  { project: "banking-cdc-pipeline", label: "Banking pipeline", note: "Measured on the pipeline" },
];

const { delivery, revenue, category } = olist;
const top = (rows: Row[]) => rows.reduce((a, b) => (b.value > a.value ? b : a));
const first = delivery.rows[0], last = delivery.rows[delivery.rows.length - 1];
const best = top(revenue.rows);
const topTwo = category.rows.slice(0, 2).map((r) => r.label.toLowerCase().replace(" ", " and "));

export const studies: Study[] = [
  {
    id: "attendance", project: "university-analytics-lakehouse", section: "dashboards",
    question: "Which students miss the 75% attendance rule?",
    finding: "For students who dropped out, 68% of course records are below the line. For active students it is 21%.",
    means: "Attendance is worth watching as an early signal. The dashboard goes one step further and lists the students who can still recover before the exam.",
    method: "Share of student-course records under 75%, read from a mart built on 3.98 million attendance rows. The data is synthetic, and the link between attendance and dropping out was designed into it.",
    rows: [{ label: "Dropped", value: 67.51 }, { label: "Active", value: 21.49 }, { label: "Graduated", value: 20.03 }, { label: "Inactive", value: 17.85 }],
    chart: "bar", columns: ["Student status", "Course records below 75% attendance"], unit: "%", decimals: 1, domain: [0, 80], ticks: [0, 20, 40, 60, 80],
  },
  {
    id: "exams", project: "university-analytics-lakehouse", section: "dashboards",
    question: "Do supplementary exams rescue most students?",
    finding: "Three in four pass a supplementary exam, against more than nine in ten in the regular ones.",
    means: "About a quarter still do not pass. Extra teaching before the supplementary exam would reach a small group that clearly needs it.",
    method: "Pass rate by exam type across 230,393 results. Only students who appeared are counted, and each course has equal weight. Synthetic data.",
    rows: [{ label: "Midterm", value: 91.86 }, { label: "End term", value: 91.75 }, { label: "Supplementary", value: 75.76 }],
    chart: "bar", columns: ["Exam type", "Pass rate"], unit: "%", decimals: 1, domain: [0, 100], ticks: [0, 25, 50, 75, 100],
  },
  {
    id: "fees", project: "university-analytics-lakehouse", section: "dashboards",
    question: "Where is the unpaid fee money?",
    finding: "Tuition accounts for ₹15.38 crore of the ₹20.42 crore outstanding.",
    means: "About three quarters of the total is more than 90 days late, so follow-up should start with the oldest tuition invoices.",
    method: "Unpaid balance per invoice from successful payments only, aged to the latest date in the data. Invoices the source marks as paid or cancelled are left out. Synthetic data.",
    rows: [{ label: "Tuition", value: 15.38 }, { label: "Hostel", value: 3.47 }, { label: "Transport", value: 0.65 }, { label: "Examination", value: 0.57 }, { label: "Library", value: 0.35 }],
    chart: "ranked", columns: ["Fee type", "Outstanding, ₹ crore"], unit: " cr", prefix: "₹", decimals: 2,
  },
  {
    id: "delivery", project: "ecommerce-sales-analytics", section: "analysis", sql: delivery.sql,
    question: "Does faster delivery lead to better reviews?",
    finding: `Reviews average ${first.value.toFixed(2)} when delivery takes five days or less, and ${last.value.toFixed(2)} after thirty.`,
    means: "Scores fall fastest once delivery passes 20 days, so that is the group to investigate first. This is a link and not proof: slow orders may have other problems too.",
    method: "Delivered orders were grouped by days from purchase to arrival, then joined to their review scores and averaged.",
    rows: delivery.rows, chart: "bar", columns: ["Days to deliver", "Average review, out of 5"], unit: "", decimals: 2, domain: [0, 5], ticks: [0, 1, 2, 3, 4, 5],
  },
  {
    id: "revenue", project: "ecommerce-sales-analytics", section: "analysis", sql: revenue.sql,
    question: "Is revenue still growing?",
    finding: `It peaked in ${best.label.replace(" 17", " 2017").replace(" 18", " 2018")} at R$${best.value}k, then held steady through 2018.`,
    means: "Every month from January 2018 stayed between R$826k and R$978k. Growth had leveled off, so a 2018 plan could not simply extend the 2017 curve.",
    method: "Item prices from delivered orders, summed by purchase month. Freight is excluded, and so are the few orders from 2016.",
    rows: revenue.rows, chart: "bar", columns: ["Month", "Item revenue, thousands of BRL"], unit: "k", prefix: "R$",
  },
  {
    id: "category", project: "ecommerce-sales-analytics", section: "analysis", sql: category.sql,
    question: "Which product categories bring in the most?",
    finding: `Two categories pass R$1.1 million each: ${topTwo.join(", then ")}.`,
    means: "These are the categories where a stock or seller problem would cost the most sales. The dataset has no costs, so it cannot say which are the most profitable.",
    method: "Four tables joined, item prices summed by category and ranked. The top seven with an English translation are shown.",
    rows: category.rows, chart: "ranked", columns: ["Category", "Item revenue, thousands of BRL"], unit: "k", prefix: "R$",
  },
  {
    id: "freshness", project: "banking-cdc-pipeline", section: "performance",
    question: "How fresh is the data when someone needs it?",
    finding: "Half of live changes reach the warehouse within 56 seconds. During a bulk backfill, it takes 98.",
    means: "That is fast enough to monitor activity through the day, and too slow to stop a payment as it happens. Backfills belong in quiet hours.",
    method: "Time from the PostgreSQL commit to the row landing in Snowflake RAW. The dbt build and the Power BI refresh come after this and are not included.",
    rows: [{ label: "Live, median", value: 56 }, { label: "Live, 95th pct.", value: 68 }, { label: "Bulk, median", value: 98 }, { label: "Bulk, 95th pct.", value: 159 }],
    chart: "ranked", columns: ["Workload", "Commit to Snowflake RAW, seconds"], unit: " s",
  },
];
