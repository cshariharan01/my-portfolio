import React from 'react';
import {
  FaGithub,
  FaGitAlt,
  FaDatabase,
  FaProjectDiagram,
  FaChartBar,
} from 'react-icons/fa';
import {
  SiPython,
  SiApachekafka,
  SiApachespark,
  SiApacheairflow,
  SiApachecassandra,
  SiDocker,
  SiMysql,
  SiClickhouse,
  SiPostgresql,
  SiJenkins,
  SiLinux,
} from 'react-icons/si';
import { TbSql } from 'react-icons/tb';

const qaData = [
  {
    category: "Data Engineering & Streaming",
    title: "Data Streaming & Distributed Processing",
    description: "Designing real-time and batch data pipelines using distributed streaming frameworks, message brokers, and workflow orchestrators.",
    skills: [
      "Apache Kafka",
      "Apache Spark",
      "PySpark",
      "Apache Airflow",
      "Change Data Capture (CDC)",
      "Fault-Tolerant Streaming"
    ],
    icons: [
      { icon: SiApachekafka, color: '#E535AB', title: 'Apache Kafka' },
      { icon: SiApachespark, color: '#E25A1C', title: 'Apache Spark' },
      { icon: SiApacheairflow, color: '#017CEE', title: 'Apache Airflow' },
      {
        icon: () => (
          <span className="text-[10px] font-bold px-1.5 py-0.5 bg-gray-700 rounded text-sky-300 border border-gray-600">
            PySpark
          </span>
        ),
        color: '',
        title: 'PySpark'
      },
      {
        icon: () => (
          <span className="text-[10px] font-bold px-1.5 py-0.5 bg-gray-700 rounded text-emerald-300 border border-gray-600">
            CDC
          </span>
        ),
        color: '',
        title: 'Change Data Capture'
      }
    ],
  },
  {
    category: "Languages & Querying",
    title: "Programming & Query Languages",
    description: "Strong foundation in data-centric programming, script automation, and advanced relational querying.",
    skills: ["SQL", "Python", "Complex Stored Procedures", "Window Functions", "JSON Functions"],
    icons: [
      { icon: SiPython, color: '#3776AB', title: 'Python' },
      { icon: TbSql, color: '#00758F', title: 'SQL' },
      {
        icon: () => (
          <span className="text-[10px] font-bold px-1.5 py-0.5 bg-gray-700 rounded text-amber-300 border border-gray-600">
            JSON Ops
          </span>
        ),
        color: '',
        title: 'MySQL JSON Functions'
      }
    ],
  },
  {
    category: "Databases & Storage",
    title: "Databases & Analytical Storage",
    description: "Expertise in transactional RDBMS, high-speed analytical OLAP engines, and distributed NoSQL datastores.",
    skills: [
      "MySQL",
      "ClickHouse (OLAP)",
      "Apache Cassandra (NoSQL)",
      "PostgreSQL",
      "Query Optimization"
    ],
    icons: [
      { icon: SiMysql, color: '#00758F', title: 'MySQL' },
      { icon: SiClickhouse, color: '#FACC15', title: 'ClickHouse' },
      { icon: SiApachecassandra, color: '#1287B1', title: 'Apache Cassandra' },
      { icon: SiPostgresql, color: '#4169E1', title: 'PostgreSQL' },
      { icon: FaDatabase, color: '#38BDF8', title: 'Data Modeling' }
    ],
  },
  {
    category: "ETL & BI Tools",
    title: "ETL Pipelines & Business Intelligence",
    description: "Building automated data extraction, transformation, and reporting systems for mission-critical enterprise decision making.",
    skills: [
      "Pentaho Data Integration (PDI / Kettle)",
      "Pentaho Report Designer",
      "Power BI",
      "Automated Reporting",
      "Data Modeling"
    ],
    icons: [
      {
        icon: () => (
          <span className="text-[10px] font-bold px-1.5 py-0.5 bg-gray-700 rounded text-emerald-400 border border-gray-600">
            Pentaho PDI
          </span>
        ),
        color: '',
        title: 'Pentaho Data Integration'
      },
      { icon: FaChartBar, color: '#F2C811', title: 'Power BI' },
      {
        icon: () => (
          <span className="text-[10px] font-bold px-1.5 py-0.5 bg-gray-700 rounded text-cyan-300 border border-gray-600">
            Reports
          </span>
        ),
        color: '',
        title: 'Pentaho Report Designer'
      }
    ],
  },
  {
    category: "DevOps & Tools",
    title: "Containerization, CI/CD & Tooling",
    description: "Streamlining data pipelines with containerized environments, automated build pipelines, and version control.",
    skills: ["Docker", "Docker Compose", "Jenkins", "Git", "GitHub", "Linux"],
    icons: [
      { icon: SiDocker, color: '#2496ED', title: 'Docker' },
      { icon: SiJenkins, color: '#D24939', title: 'Jenkins' },
      { icon: FaGitAlt, color: '#F05032', title: 'Git' },
      { icon: FaGithub, color: '#F1F5F9', title: 'GitHub' },
      { icon: SiLinux, color: '#FCC624', title: 'Linux' }
    ],
  },
  {
    category: "Concepts",
    title: "Data Engineering Architecture & Concepts",
    description: "End-to-end data lifecycle management, stream processing paradigms, and reliability engineering.",
    skills: [
      "CDC (Change Data Capture)",
      "Batch & Real-Time Ingestion",
      "Fault-Tolerant Checkpointing",
      "NoSQL Keyspace Design",
      "Performance Tuning",
      "Data Integrity & Auditing"
    ],
    icons: [
      { icon: FaProjectDiagram, color: '#38BDF8', title: 'Pipeline Architecture' },
      { icon: FaDatabase, color: '#A78BFA', title: 'Distributed Systems' }
    ],
  }
];

export default qaData;
