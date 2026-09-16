// src/data/ExperienceData.js

const experienceData = [
  {
    company: "Solartis Technology",
    location: "Madurai, Tamil Nadu",
    role: "Software Engineer",
    period: "Sep 2022 – Present",
    description: [
      "Developed CDC-based data pipelines using Python to capture MySQL transactional changes and process them through Kafka and Spark for real-time analytics.",
      "Built scalable ingestion workflows to handle INSERT, UPDATE, and DELETE events, ensuring accurate data synchronization across systems.",
      "Implemented data transformation and validation logic using Spark and SQL before loading curated datasets into ClickHouse.",
      "Automated data processing and monitoring workflows, enabling near real-time reporting and improving data availability.",
      "Created customer-specific reports using Pentaho Report Designer for 10+ clients, reducing manual reporting effort by 30% and enabling faster business decision-making.",
      "Led the design and maintenance of 10+ ETL pipelines leveraging Pentaho Kettle (PDI), automating data extraction, transformation, and loading across diverse customer environments, enhancing data accessibility by 15%.",
      "Revamped complex MySQL queries, stored procedures, views, and functions, accelerating report generation speed by 35% and eliminating critical query bottlenecks to enhance overall system performance.",
      "Implemented MySQL JSON functions to perform production data fixes, improving data integrity by 25% and boosting operational efficiency for customer-facing systems."
    ],
    technologies: [
      "Python",
      "Apache Kafka",
      "Apache Spark",
      "MySQL",
      "ClickHouse",
      "Pentaho PDI",
      "Pentaho Report Designer",
      "SQL",
      "CDC",
      "ETL Pipelines"
    ]
  }
];

export default experienceData;
