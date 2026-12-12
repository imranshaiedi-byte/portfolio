/**
 * Five domain-grouped technical capability categories.
 * Order matters — UI renders in this sequence.
 */

export interface SkillCategory {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  skills: string[];
  accent: "gold" | "emerald" | "bronze" | "silver";
}

export const skillCategories: SkillCategory[] = [
  {
    id: "lakehouse",
    title: "Lakehouse & Data Engineering",
    eyebrow: "01 — Medallion Platforms",
    description:
      "Config-driven Bronze/Silver/Gold lakehouses on Databricks — Auto Loader ingestion, Lakeflow Declarative Pipelines (DLT), Unity Catalog governance and SAP ECC/BW integration at enterprise scale.",
    skills: [
      "Databricks (AWS & Azure)",
      "Lakeflow Declarative Pipelines / DLT",
      "Auto Loader",
      "Unity Catalog",
      "Asset Bundles (DABs)",
      "Medallion Architecture",
      "SAP BW & SAP ECC Integration",
      "dbt",
      "Airflow",
      "Fivetran / Stitch / Syncari",
    ],
    accent: "gold",
  },
  {
    id: "cloud-serverless",
    title: "Cloud & Serverless Infrastructure",
    eyebrow: "02 — AWS / GCP / Azure",
    description:
      "Production AWS estates end to end — 180+ security-hardened Lambdas, zero-downtime P1→P2 migration, event-driven automation and cost-aware BigQuery engineering on GCP.",
    skills: [
      "AWS (S3, Lambda, DynamoDB, SQS, SNS)",
      "EventBridge / Step Functions / API Gateway",
      "Secrets Manager / Parameter Store / IAM",
      "CloudWatch / RDS / EC2 / Cloud9",
      "Google Cloud Platform / BigQuery",
      "Azure Databricks",
      "PostgreSQL / DuckDB",
      "Linux",
    ],
    accent: "emerald",
  },
  {
    id: "languages-modeling",
    title: "Languages & Data Modeling",
    eyebrow: "03 — Python / SQL / Spark",
    description:
      "Python, PySpark and advanced SQL for performance-engineered pipelines (72% faster month-end close), auditable FIFO/COGS finance models and ML-assisted reporting automation.",
    skills: [
      "Python",
      "PySpark / Spark SQL",
      "SQL / Hive",
      "Pandas",
      "Financial Data Modeling",
      "Data Warehousing",
      "FIFO Inventory & COGS Modeling",
      "AI-Assisted Engineering",
    ],
    accent: "bronze",
  },
  {
    id: "bi-governance",
    title: "BI, Governance & Semantic Layer",
    eyebrow: "04 — Metric Views & Reconciliation",
    description:
      "Governed self-service analytics: 20+ Unity Catalog metric views, Databricks AI/BI and Tableau dashboards, line-by-line SAP reconciliation and JAKIM Halal compliance monitoring.",
    skills: [
      "Databricks AI/BI Dashboards",
      "Unity Catalog Metric Views",
      "Tableau / Looker Studio / Metabase",
      "Semantic Layer & Reporting Contracts",
      "Data Governance & Reconciliation",
      "Excel / Google Sheets (Connected Sheets)",
      "Marketo / Pendo / Syncari",
    ],
    accent: "silver",
  },
  {
    id: "cicd-collaboration",
    title: "CI/CD, DevOps & Collaboration",
    eyebrow: "05 — Release Governance",
    description:
      "Branch-protected GitHub Actions + Asset Bundle delivery across dev/pre-prod/prod, rollback-safe promotion, and the people systems around it — hiring rubrics, mentoring and code ownership.",
    skills: [
      "GitHub Actions / CI/CD Workflows",
      "Databricks Asset Bundles (DABs)",
      "Release Management",
      "Branch Protection & Promotion Gates",
      "Git / PR Governance (1,000+ PRs)",
      "Jira / Confluence / Asana",
      "Technical Mentoring & Hiring",
      "API Integration",
    ],
    accent: "gold",
  },
];

export const allSkills: string[] = skillCategories.flatMap((c) => c.skills);

export default skillCategories;
