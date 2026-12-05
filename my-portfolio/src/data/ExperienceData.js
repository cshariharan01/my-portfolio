// src/data/ExperienceData.js

const experienceData = [
  {
    company: "Solartis Technology",
    location: "Madurai, Tamil Nadu",
    role: "Software Engineer",
    period: "September 2022 – Present",
    description: [
      "Contributed to an enterprise database migration offloading heavy reporting from operational MySQL OLTP to a dedicated ClickHouse analytical store, reducing production database CPU load by 40%.",
      "Designed and implemented target ClickHouse table schemas, MergeTree DDLs, and reporting views to model multi-million row insurance policies and transaction histories for high-speed querying.",
      "Led the reporting tool migration from legacy Pentaho Report Designer to JasperReports across 10+ enterprise clients, rewriting data sources and optimizing reporting logic to cut generation time by 35%.",
      "Executed rigorous data validation and reconciliation protocols between source MySQL transactions and target ClickHouse datasets, ensuring zero data leakage and 100% metric fidelity.",
      "Developed customer-specific reporting solutions using Pentaho Report Designer, reducing manual reporting overhead by 30% and facilitating executive business decision-making.",
      "Engineered and maintained 10+ ETL pipelines using Pentaho Data Integration (PDI / Kettle) to automate data extraction, cleansing, and cross-system synchronization.",
      "Implemented targeted MySQL JSON functions and transactional scripts to execute safe production data fixes, resolving complex policy data inconsistencies and boosting data integrity by 25%."
    ],
    technologies: [
      "MySQL",
      "ClickHouse",
      "JasperReports",
      "Pentaho PDI",
      "Pentaho Report Designer"
    ]
  }
];

export default experienceData;
