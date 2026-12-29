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
    note: "Formerly Pyxis Blu Solutions Pvt. Ltd. The title is frontend; the work spans interface, API and database.",
    period: "May 2023 to present",
    groups: [
      {
        title: "Application development",
        points: [
          "Build and maintain modules of a live college ERP and CRM in Angular, and own its NgRx state architecture and role-based access control across 13+ modules.",
          "Cut repeat API calls by 80% with caching, and API response time by 20%.",
          "Manage production releases through Azure DevOps YAML pipelines, across 133 versions.",
        ],
      },
      {
        title: "Data and production support",
        points: [
          "Write and optimize SQL Server queries and stored procedures for finance and academic reporting over 50,000+ records.",
          "Extract CRM data into Azure Data Lake Storage Gen2 and process it with PySpark into attendance, exam and fee reports.",
          "Handle production support, fixing data and report issues through planned releases.",
        ],
      },
    ],
    stack: ["Angular", "TypeScript", "NgRx", "Node.js", "SQL Server", "PySpark", "Azure DevOps"],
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
