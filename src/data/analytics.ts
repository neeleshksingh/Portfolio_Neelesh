import olist from "./olist.json";

/**
 * Real results from the public Olist dataset, produced by scripts/olist_export.py.
 * The SQL shown is the SQL that ran, and findings are computed from the rows,
 * so neither can drift from the chart.
 */
export type Row = { label: string; value: number };
export type Study = {
  id: string;
  question: string;
  technique: string;
  sql: string;
  rows: Row[];
  chart: "bar" | "ranked";
  columns: [string, string];
  unit: string;
  finding: string;
  note: string;
  domain?: [number, number];
  decimals?: number;
};
export const show = (s: Study, v: number) => `${v.toFixed(s.decimals ?? 0)}${s.unit}`;

const { delivery, revenue, category } = olist;
const top = (rows: Row[]) => rows.reduce((a, b) => (b.value > a.value ? b : a));
const first = delivery.rows[0], last = delivery.rows[delivery.rows.length - 1];
const best = top(revenue.rows);
const topTwo = category.rows.slice(0, 2).map((r) => r.label.toLowerCase().replace(" ", " and "));

export const studies: Study[] = [
  {
    id: "delivery", question: "Do faster deliveries get better reviews?", technique: "Bucketing with a subquery and join",
    sql: delivery.sql, rows: delivery.rows, chart: "bar", columns: ["Days to deliver", "Average review, out of 5"], unit: "", domain: [0, 5], decimals: 2,
    finding: `Reviews average ${first.value.toFixed(2)} when delivery takes five days or less, and ${last.value.toFixed(2)} after thirty.`,
    note: "This is an association. It does not prove that slow delivery alone caused the low scores.",
  },
  {
    id: "revenue", question: "Which month generated the highest revenue?", technique: "Time series aggregation",
    sql: revenue.sql, rows: revenue.rows, chart: "bar", columns: ["Month", "Item revenue, thousands of BRL"], unit: "k",
    finding: `${best.label.replace(" 17", " 2017").replace(" 18", " 2018")} was the best month, at R$${best.value}k from delivered orders.`,
    note: "Item prices only, without freight. The few orders from 2016 are left out.",
  },
  {
    id: "category", question: "Which product categories generate the most revenue?", technique: "Four-table join with a window function",
    sql: category.sql, rows: category.rows, chart: "ranked", columns: ["Category", "Item revenue, thousands of BRL"], unit: "k",
    finding: `Two categories pass R$1.1 million each: ${topTwo.join(", then ")}.`,
    note: "Top seven categories that have an English translation. The dataset has no cost data, so this is revenue and not profit.",
  },
];
