/** Verified figures from the Banking CDC project. Do not add estimates here. */
export const latency = {
  value: 56,
  p95: 68,
  unit: "seconds",
  label: "Median latency from a live change in PostgreSQL to a row in Snowflake RAW",
  measured: ["PostgreSQL", "Debezium", "Kafka", "Consumer", "MinIO", "Airflow", "Snowflake RAW"],
  notMeasured: ["dbt", "Marts", "Power BI"],
};

export const qualityMetrics = [
  { value: 49, suffix: "", label: "dbt data tests", note: "Checks on the data itself, after it is modeled." },
  { value: 45, suffix: "", label: "unit tests passed", note: "Checks on the Python code." },
  { value: 92, suffix: "%", label: "code coverage", note: "For the consumer and the load DAG, not the whole repository." },
];
