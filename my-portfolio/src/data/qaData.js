import React from 'react';
import {
  FaDatabase,
  FaProjectDiagram,
  FaChartBar,
  FaShieldAlt,
  FaTerminal,
} from 'react-icons/fa';
import {
  SiPython,
  SiDocker,
  SiMysql,
  SiClickhouse,
  SiJenkins,
  SiGit,
} from 'react-icons/si';
import { TbSql } from 'react-icons/tb';

const qaData = [
  {
    category: "Databases",
    title: "OLTP & OLAP Databases",
    description: "Designing and managing operational MySQL databases and high-speed analytical ClickHouse stores for multi-million row workloads.",
    skills: [
      "MySQL 8.0 (InnoDB, Buffer Pool, Partitioning)",
      "ClickHouse (MergeTree Engines, Materialized Views)",
      "ReplacingMergeTree & SummingMergeTree",
      "Columnar Schema Design"
    ],
    icons: [
      { icon: SiMysql, color: '#4479A1', title: 'MySQL 8.0' },
      { icon: SiClickhouse, color: '#FFCC01', title: 'ClickHouse' },
      { icon: FaDatabase, color: '#60A5FA', title: 'Database Architecture' },
    ],
  },
  {
    category: "SQL & Database Development",
    title: "SQL & Database Development",
    description: "Writing complex analytical queries, stored procedures, triggers, and safe transactional production data fixes.",
    skills: [
      "Advanced SQL (Complex Joins, Subqueries, Window Functions)",
      "DDL / DML",
      "Stored Procedures, Views & Triggers",
      "MySQL JSON Functions"
    ],
    icons: [
      { icon: TbSql, color: '#38BDF8', title: 'Advanced SQL' },
      { icon: SiMysql, color: '#4479A1', title: 'MySQL' },
    ],
  },
  {
    category: "Database Migration & Validation",
    title: "Database Migration & Validation",
    description: "Offloading heavy analytical workloads from MySQL OLTP to ClickHouse with automated reconciliation and zero data leakage.",
    skills: [
      "MySQL to ClickHouse Migration",
      "Analytical Schema Design",
      "Data Reconciliation",
      "Row Count & Metric Auditing"
    ],
    icons: [
      { icon: SiClickhouse, color: '#FFCC01', title: 'ClickHouse' },
      { icon: FaProjectDiagram, color: '#34D399', title: 'Data Reconciliation' },
    ],
  },
  {
    category: "Performance Tuning & Operations",
    title: "Performance Tuning & DBA Operations",
    description: "Optimizing slow queries with EXPLAIN plans and applying MySQL DBA fundamentals for reliable production operations.",
    skills: [
      "EXPLAIN Analysis",
      "Composite & Covering Indexing",
      "Lock Triage",
      "Non-Blocking Backup",
      "Least-Privilege RBAC"
    ],
    icons: [
      { icon: FaShieldAlt, color: '#F59E0B', title: 'DBA & Security' },
      { icon: SiMysql, color: '#4479A1', title: 'Query Tuning' },
    ],
  },
  {
    category: "Reporting & ETL Tools",
    title: "Reporting & ETL Pipelines",
    description: "Modernizing enterprise reporting from Pentaho to JasperReports and building automated ETL workflows.",
    skills: [
      "JasperReports (Jaspersoft Studio)",
      "Pentaho Report Designer",
      "Pentaho Data Integration (PDI / Kettle)",
      "Excel"
    ],
    icons: [
      { icon: FaChartBar, color: '#FBBF24', title: 'JasperReports & Pentaho' },
      { icon: FaProjectDiagram, color: '#A78BFA', title: 'Pentaho PDI' },
    ],
  },
  {
    category: "Tools & Utilities",
    title: "Tools & Utilities",
    description: "Scripting, containerization, CI/CD, and database administration utilities for day-to-day engineering workflows.",
    skills: [
      "Python",
      "PowerShell / Bash basics",
      "Docker basics",
      "Git",
      "Jenkins",
      "DBeaver",
      "MySQL Workbench"
    ],
    icons: [
      { icon: SiPython, color: '#3776AB', title: 'Python' },
      { icon: SiDocker, color: '#2496ED', title: 'Docker' },
      { icon: SiGit, color: '#F05032', title: 'Git' },
      { icon: SiJenkins, color: '#D24939', title: 'Jenkins' },
      { icon: FaTerminal, color: '#9CA3AF', title: 'PowerShell / Bash' },
    ],
  },
];

export default qaData;
