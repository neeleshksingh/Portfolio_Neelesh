/** Verified figures from the project repositories. Do not add estimates here. */
export const reconciliation = {
  value: 3981184,
  tables: 8,
  checks: [
    { value: 1475, suffix: "", label: "orphan rows quarantined", note: "Exactly the number injected into the clean seed." },
    { value: 2, suffix: "", label: "full runs in every CI build", note: "The build fails if any Gold or quarantine count changes." },
    { value: 18, suffix: "", label: "Azure resources in Terraform", note: "With managed identities and no stored keys." },
  ],
};

export const latency = {
  value: 56,
  p95: 68,
  measured: ["PostgreSQL", "Debezium", "Kafka", "Consumer", "MinIO", "Airflow", "Snowflake RAW"],
  notMeasured: ["dbt", "Marts", "Power BI"],
};
