/** Paid work only, taken from the resume. Independent projects belong in projects.ts. */
export type Role = {
  title: string;
  company: string;
  note: string;
  period: string;
  groups: { title?: string; points: string[] }[];
  stack: string[];
};

export const experience: Role[] = [
  {
    title: "Frontend Developer",
    company: "Pyxis Blu Infotech",
    note: "Formerly Pyxis Blu Solutions Pvt. Ltd., a unit of Nitya Ananta Education Pvt. Ltd. The title is frontend; the work also covers SQL Server reporting, PySpark and production support.",
    period: "May 2023 to present",
    groups: [
      {
        title: "Data and reporting",
        points: [
          "Develop optimized SQL Server queries and stored procedures for finance and academic reporting (ledger summaries, daily fee collections, exam analysis) over 50,000+ records, feeding the finance KPI dashboards used by staff.",
          "Extract operational CRM data from SQL Server into Azure Data Lake Storage Gen2, and use PySpark for cleansing, de-duplication, multi-table joins and aggregations.",
          "Produce department-wise attendance, exam and fee reports for management from that data.",
          "Handle production support for the live CRM, fixing data and report issues through planned releases without downtime.",
        ],
      },
      {
        title: "Application development",
        points: [
          "Build dashboards, bulk exam registration and attendance workflows in Angular, and own NgRx state and role-based access across 13+ modules.",
          "Cut repeat API calls by 80% with caching, and API response time by 20%.",
          "Manage production releases through Azure DevOps YAML pipelines, across 133 versions.",
        ],
      },
    ],
    stack: ["SQL Server", "PySpark", "ADLS Gen2", "Azure DevOps", "Angular", "TypeScript", "NgRx", "Node.js"],
  },
  {
    title: "Computer Operator (contract at NHAI)",
    company: "Scientific Security Management Services Pvt. Ltd.",
    note: "Deployed at the National Highways Authority of India.",
    period: "Oct 2021 to May 2023",
    groups: [{ points: ["Entered and validated 50,000+ records a month, checking them with SQL and Python before submission."] }],
    stack: ["SQL", "Python"],
  },
];

export type Credential = { title: string; issuer: string; year: string; url?: string };

export const education: Credential[] = [
  { title: "B.Tech, Computer Science and Engineering", issuer: "Adamas University, Kolkata", year: "2017 to 2021" },
];
/** The resume lists none. Add entries here and they appear in the journey. */
export const certifications: Credential[] = [];
