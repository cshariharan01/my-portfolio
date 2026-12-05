// src/data/projectsData.js

const projectsData = [
  {
    title: "Operational to Analytical Database & Reporting Migration",
    subtitle: "MySQL to ClickHouse & Pentaho to JasperReports",
    role: "Database & Data Engineer",
    period: "Enterprise Migration",
    metrics: [
      { value: "40%", label: "MySQL CPU Load Reduced" },
      { value: "35%", label: "Faster Report Generation" },
      { value: "100%", label: "Data Consistency" }
    ],
    bullets: [
      "Addressed severe latency and lock contention on primary operational MySQL databases caused by heavy analytical reporting by participating in migrating the reporting platform to ClickHouse.",
      "Designed target ClickHouse schemas using ReplacingMergeTree and SummingMergeTree engines, creating partitioned structures and reporting views for low-latency aggregation.",
      "Migrated customer-facing insurance reports from Pentaho Report Designer to JasperReports, designing reusable report templates and parameterized SQL queries to accelerate generation by 35%.",
      "Formulated automated SQL-based data reconciliation scripts comparing row counts, financial premiums, and status distributions between MySQL and ClickHouse, certifying 100% data consistency."
    ],
    technologies: [
      "MySQL",
      "ClickHouse",
      "JasperReports",
      "Pentaho PDI",
      "SQL"
    ]
  },
  {
    title: "Customer Reporting Solutions",
    subtitle: "Enterprise Client Reporting & Query Optimization",
    role: "Database & Reporting Engineer",
    period: "Production Reporting",
    metrics: [
      { value: "10+", label: "Enterprise Clients" },
      { value: "30%", label: "Manual Effort Reduced" },
      { value: "SQL", label: "Query Bottlenecks Resolved" }
    ],
    bullets: [
      "Designed and delivered customized reporting solutions for 10+ clients using Pentaho Report Designer, translating business reporting requirements into structured, customer-specific reports.",
      "Developed and refined report queries and data presentation logic to deliver accurate business information and support customer reporting requirements across multiple environments.",
      "Investigated report execution issues and optimized underlying MySQL queries to reduce query bottlenecks and improve report generation performance.",
      "Managed report enhancements, troubleshooting, and ongoing maintenance to improve reporting reliability and reduce manual reporting effort by 30%."
    ],
    technologies: [
      "Pentaho Report Designer",
      "MySQL",
      "SQL"
    ]
  },
  {
    title: "ETL Pipeline Development & Optimization",
    subtitle: "Automated Extraction, Transformation & Loading",
    role: "Data Engineer",
    period: "ETL & Data Processing",
    metrics: [
      { value: "10+", label: "ETL Pipelines Built" },
      { value: "35%", label: "Report Speed Improved" },
      { value: "25%", label: "Data Integrity Boosted" }
    ],
    bullets: [
      "Designed, developed, and maintained 10+ ETL pipelines using Pentaho Data Integration (PDI/Kettle), automating data extraction, transformation, and loading across multiple customer environments.",
      "Built and maintained ETL transformations to process source data and deliver structured datasets for downstream reporting and business requirements.",
      "Troubleshot ETL job failures and data-processing issues, identifying root causes and implementing fixes to improve pipeline reliability and data consistency.",
      "Optimized MySQL queries, stored procedures, views, and functions supporting data processing and reporting workflows, contributing to a 35% improvement in report generation speed."
    ],
    technologies: [
      "Pentaho Data Integration (PDI/Kettle)",
      "MySQL",
      "SQL"
    ]
  }
];

export default projectsData;
