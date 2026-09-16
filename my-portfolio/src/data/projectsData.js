// src/data/projectsData.js

const projectsData = [
  {
    title: "Real-Time CDC Data Processing Pipeline",
    subtitle: "Change Data Capture & Stream Analytics",
    role: "Data Engineer",
    period: "Production Project",
    metrics: [
      { value: "500+", label: "Daily Events Replicated" },
      { value: "100%", label: "Real-Time Data Movement" },
      { value: "0", label: "Manual Refresh Needed" }
    ],
    bullets: [
      "Engineered a CDC-based data pipeline to capture MySQL transactional changes and stream data through Apache Kafka, enabling reliable real-time data movement across analytical systems.",
      "Developed Python-based ingestion services to process MySQL binlog events, handling INSERT, UPDATE, and DELETE operations for accurate incremental data replication.",
      "Built Apache Spark processing workflows to validate, transform, and enrich CDC events before loading curated datasets into ClickHouse for downstream analytics.",
      "Automated the replication of 500+ daily transactional events into ClickHouse, eliminating manual data refresh activities and enabling near real-time reporting and improved data availability."
    ],
    technologies: [
      "Python",
      "Apache Kafka",
      "Apache Spark",
      "MySQL",
      "ClickHouse",
      "SQL",
      "CDC"
    ]
  },
  {
    title: "Real-Time Data Streaming Pipeline",
    subtitle: "High-Throughput Ingestion & Storage",
    role: "Data Engineer",
    period: "Streaming Architecture Project",
    metrics: [
      { value: "60+", label: "Records / Min Streamed" },
      { value: "0%", label: "Data Loss via Checkpointing" },
      { value: "24/7", label: "Automated Airflow DAGs" }
    ],
    bullets: [
      "Architected and led the development of a real-time data ingestion pipeline using Apache Kafka that continuously streams user data from a REST API, processing approximately 60+ records per minute through a dedicated Kafka topic.",
      "Implemented Apache Airflow DAGs in Python to automate daily pipeline workflows, minimizing manual intervention and ensuring reliable data extraction and transformation.",
      "Constructed a Spark Streaming application using PySpark to consume Kafka messages, validate schemas, and persist records to Apache Cassandra with zero data loss via fault-tolerant checkpointing.",
      "Designed a NoSQL data model in Apache Cassandra with a custom keyspace and table schema to support high-throughput write operations, enabling efficient storage and retrieval of real-time streaming data."
    ],
    technologies: [
      "Python",
      "PySpark",
      "Apache Kafka",
      "Apache Airflow",
      "Apache Cassandra",
      "Docker",
      "PostgreSQL"
    ]
  },
  {
    title: "Academic Performance Analytics Dashboard",
    subtitle: "Awarded Best Final Year Project",
    role: "BI & Data Analyst",
    period: "Final Year Capstone",
    metrics: [
      { value: "6", label: "Departments Analyzed" },
      { value: "3 Years", label: "Historical Records" },
      { value: "#1", label: "Best Project Award" }
    ],
    bullets: [
      "Engineered an interactive Power BI dashboard analyzing multidimensional academic performance across 6 engineering departments over 3 academic years.",
      "Designed ETL data cleaning pipelines and dimensional models to aggregate examination, attendance, and departmental KPIs into unified dashboards.",
      "Honored with the Best Final Year Project Award (2022) at AAA College for actionable reporting, data storytelling, and analytical rigour."
    ],
    technologies: [
      "Power BI",
      "SQL",
      "ETL Pipelines",
      "Data Modeling",
      "Data Visualization"
    ]
  }
];

export default projectsData;
