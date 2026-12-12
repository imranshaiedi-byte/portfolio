/**
 * Deep-dive case studies. `diagramId` links each study to an architecture
 * diagram component rendered by the UI layer (e.g. `<ArchitectureDiagram id={...} />`).
 */

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  eyebrow: string;
  company: string;
  period: string;
  title: string;
  subtitle: string;
  challenge: string;
  architectureSummary: string;
  decisions: string[];
  metrics: CaseStudyMetric[];
  techStack: string[];
  diagramId:
    | "averis-lakehouse"
    | "goto-cloud-migration"
    | "hexagon-bigquery-modernization"
    | "foodpanda-analytics-ml";
  accent: "gold" | "emerald" | "bronze" | "silver";
}

export const caseStudies: CaseStudy[] = [
  {
    id: "averis-lakehouse",
    slug: "averis-lakehouse",
    eyebrow: "Enterprise Finance Lakehouse",
    company: "Averis Sdn Bhd",
    period: "2026 — Present",
    title: "Rebuilding month-end finance reporting on a governed Databricks lakehouse",
    subtitle:
      "Config-driven Bronze/Silver/Gold Medallion platform integrating SAP ECC, SAP BW and planning workbooks — replacing manual Excel close packs with auditable, self-service analytics.",
    challenge:
      "Finance month-end close depended on manual Excel packs across multiple business units. Reporting was slow (~67-minute peak refresh), definitions diverged by team, and hierarchy mappings for GL, cost centres and profit centres lived in spreadsheets with no reconciliation trail back to source.",
    architectureSummary:
      "A config-driven Bronze/Silver/Gold lakehouse on Databricks (AWS) and S3, ingesting SAP ECC, SAP BW and automated email-ingested planning workbooks via Auto Loader and Lakeflow Declarative Pipelines (DLT). Domain-isolated, modular project trees share SAP BW and email ingestion, published through 20+ Unity Catalog metric views with promotion gated by GitHub Actions + Databricks Asset Bundles (dev → pre-prod → prod).",
    decisions: [
      "Unified multi-BU P&L, cost and Actual vs Forecast vs Budget (MTD/YTD) reporting onto one Medallion model over shared upstream facts — one definition of truth instead of per-team Excel packs.",
      "Engineered an auditable FIFO inventory & COGS model (rolling monthly chain, EBITDA, isolated Actual/Forecast/Budget lanes) and migrated Country Mix/WACC reporting to SAP BW with line-by-line P&L reconciliation.",
      "Refactored a monolith into modular, domain-isolated project trees with shared SAP BW/email ingestion — onboarded a second business unit with zero disruption to production Finance workloads.",
      "Cut refresh runtime ~67 min → 17–19 min (heaviest stage ~45 min → <3 min) by refactoring reusable stages and consolidating 54 tasks into 17 with zero output variance.",
      "Centralised GL / cost-centre / profit-centre hierarchies into config-driven rules with automated coverage alerts and SAP ECC vs SAP BW reconciliation traceable to the exact source file; one-job, rollback-safe prod-to-sandbox Unity Catalog sync for instant environment provisioning.",
    ],
    metrics: [
      { value: "72% faster", label: "Month-end refresh: ~67m → 17–19m" },
      { value: "54 → 17", label: "Pipeline tasks consolidated, zero variance" },
      { value: "20+", label: "Databricks AI/BI dashboards & Unity Catalog metric views" },
      { value: "1,000+", label: "PRs merged; >50% gated by Imran" },
    ],
    techStack: [
      "Databricks",
      "Lakeflow Declarative Pipelines (DLT)",
      "Auto Loader",
      "Unity Catalog",
      "Asset Bundles (DABs)",
      "AWS S3",
      "SAP ECC",
      "SAP BW",
      "GitHub Actions",
      "PySpark",
      "SQL",
    ],
    diagramId: "averis-lakehouse",
    accent: "gold",
  },
  {
    id: "goto-cloud-migration",
    slug: "goto-cloud-migration",
    eyebrow: "Cloud Migration & Security Hardening",
    company: "2X Marketing — GoTo Client Engagement",
    period: "2024 — 2026",
    title: "Zero-downtime Marketo P1→P2 migration across 150+ Lambdas",
    subtitle:
      "End-to-end AWS migration for GoTo with a cloud-native P1/P2 toggle, company-first 1-Click MQL, and a Secrets Manager security uplift across 180+ functions.",
    challenge:
      "GoTo's marketing automation estate spanned Marketo P1/P2, Pendo, Syncari and AWS with 150+ Lambda functions carrying hardcoded credentials. Campaigns needed in-product lead capture live in Rescue Admin Center and WebTC, and any migration had to ship with zero downtime and zero data-fidelity loss.",
    architectureSummary:
      "Web API → AWS Lambda → Databricks → Marketo REST API → Syncari, with a custom Syncari Synapse + S3 → PostgreSQL ingestion path for reporting. A cloud-native toggle switches traffic between Marketo P1 and P2 AWS resources. TrimPartition job optimisation plus DynamoDB-backed retry/queuing hardens Syncari payload delivery; CloudWatch, EventBridge and Azure Databricks monitor every scheduled job.",
    decisions: [
      "Migrated 150+ Lambda functions from Marketo P1 to P2 with zero downtime, shipping the pipeline Web API → Lambda → Databricks → Marketo REST API → Syncari at high data fidelity throughout.",
      "Audited API keys and rolled AWS Secrets Manager + Parameter Store across 180+ Lambdas, eliminating hardcoded credentials to meet security best practice.",
      "Built a cloud-native P1/P2 toggle mechanism for seamless environment switching and operational control during and after migration.",
      "Engineered the company-first 1-Click MQL Process inside Pendo guides for GoTo Rescue+ in-product expansion — now live in Rescue Admin Center and WebTC with company-wide recognition.",
      "Integrated product health-score data into Marketo for all GoTo products, enabling segmentation-driven targeting; delivered 55+ solutions with an NPS of 10 (Oct 2024).",
    ],
    metrics: [
      { value: "150+", label: "Lambdas migrated P1 → P2, zero downtime" },
      { value: "180+", label: "Lambdas security-hardened (Secrets Manager)" },
      { value: "55+", label: "Technical solutions delivered for GoTo" },
      { value: "NPS 10", label: "Client satisfaction, October 2024" },
    ],
    techStack: [
      "AWS Lambda",
      "Secrets Manager",
      "Parameter Store",
      "DynamoDB",
      "CloudWatch",
      "EventBridge",
      "API Gateway",
      "Databricks",
      "Marketo",
      "Syncari Synapse",
      "Pendo",
      "S3",
      "PostgreSQL",
    ],
    diagramId: "goto-cloud-migration",
    accent: "emerald",
  },
  {
    id: "hexagon-bigquery-modernization",
    slug: "hexagon-bigquery-modernization",
    eyebrow: "Greenfield Warehouse & SQL Modernization",
    company: "2X Marketing — Hexagon & Internal Operations",
    period: "2024 — 2026",
    title: "From zero warehouse to a unified ETL platform — plus 170-script BigQuery modernization",
    subtitle:
      "Built Hexagon's first centralized data warehouse across 7 source platforms while spearheading an internal 170-script BigQuery refactor and GitHub CI/CD rollout across 2X.",
    challenge:
      "Hexagon operated with no centralized data warehouse — seven platforms held siloed operational data with no unified ETL layer. In parallel across internal 2X engineering operations, a 170-script Google BigQuery estate lacked consistent SQL standards, PR gates, and cost-efficient query patterns.",
    architectureSummary:
      "For Hexagon, designed a centralized ETL and warehousing architecture ingesting 7 platforms via Fivetran and custom REST APIs into a single governed warehouse. Across internal 2X Operations, standardized SQL engineering practices, refactored 170 BigQuery scripts for lower cloud spend and maintainability, and established GitHub CI/CD with mandatory PR reviews and explicit code ownership.",
    decisions: [
      "Led Hexagon's end-to-end transformation from zero data warehouse to a fully centralized ETL and warehousing solution integrating 7 platforms via Fivetran and REST APIs.",
      "Spearheaded an internal 2X codebase refactoring initiative across 170 Google BigQuery SQL scripts — improving job performance, cutting cloud spend, and achieving full team adoption of SQL best practices.",
      "Institutionalized GitHub-based CI/CD workflows, collaborative PR reviews, and clear code ownership across engagements to enforce deployment consistency.",
      "Scoped technical solutions for new engagements and renewals, owned cross-client manpower allocation, and conducted 140+ hiring screenings, assessments, and interviews.",
    ],
    metrics: [
      { value: "7 platforms", label: "Unified into one BigQuery warehouse" },
      { value: "170 scripts", label: "Legacy SQL estate refactored (internal 2X)" },
      { value: "0 → 1", label: "Zero warehouse to centralised ETL platform" },
      { value: "140+", label: "Candidates screened/assessed in parallel hiring" },
    ],
    techStack: [
      "Google BigQuery",
      "Fivetran",
      "REST APIs",
      "SQL",
      "GitHub Actions",
      "CI/CD",
      "dbt",
      "PostgreSQL",
    ],
    diagramId: "hexagon-bigquery-modernization",
    accent: "bronze",
  },
  {
    id: "foodpanda-analytics-ml",
    slug: "foodpanda-analytics-ml",
    eyebrow: "Analytics, Automation & ML",
    company: "Foodpanda MY",
    period: "2022 — 2024",
    title: "Analytics that moved revenue — and an ML model that targeted it",
    subtitle:
      "BigQuery BI, Halal-compliance and rider-economics dashboards, 400+ hours/year of automation, and a predictive ethnicity model for incentive targeting.",
    challenge:
      "Stakeholders lacked trustworthy, fast reporting: 7 large BigQuery tables needed migrating for a company-wide warehouse restructure, rider supply/incentives were managed without zone-level visibility, and Halal certification (JAKIM) compliance needed monitoring before the Bekal service could launch.",
    architectureSummary:
      "SQL on BigQuery feeding Tableau dashboards (Zone Segmentation on rider delay/idle time; JAKIM Halal compliance), Google Connected Sheets automated reporting, and Python optimisation of scheduled processes. A predictive ML model infers customer ethnicity to sharpen voucher and promotion targeting; rider lifecycle segmentation drives targeted incentives.",
    decisions: [
      "Analysed historical BigQuery data into actionable insights contributing to a 15% revenue increase, and migrated 7 large BigQuery tables to new sources on deadline during the warehouse restructure.",
      "Built Tableau dashboards for JAKIM Halal compliance (enabling the Bekal launch) and Zone Segmentation tracking rider delay/idle KPIs to optimise supply and incentives per zone.",
      "Implemented Rider Segmentation by lifecycle stage for targeted incentive programmes, improving retention.",
      "Automated reporting via Python optimisation (400+ man-hours/year saved) and Connected Sheets (reports 75% faster); led a company-wide data-cleaning initiative cutting reporting errors by 50%.",
      "Engineered a predictive ML model for customer ethnicity determination, materially improving precision of voucher and promotional incentive targeting.",
    ],
    metrics: [
      { value: "+15%", label: "Revenue increase supported by analysis" },
      { value: "400+ hrs/yr", label: "Saved via Python automation" },
      { value: "75% faster", label: "Reporting via Connected Sheets" },
      { value: "−50%", label: "Reporting errors after data cleaning" },
    ],
    techStack: [
      "BigQuery",
      "SQL",
      "Tableau",
      "Python",
      "Pandas",
      "Google Connected Sheets",
      "Machine Learning",
    ],
    diagramId: "foodpanda-analytics-ml",
    accent: "silver",
  },
];

export const caseStudyBySlug = (slug: string): CaseStudy | undefined =>
  caseStudies.find((c) => c.slug === slug);

export const caseStudyById = (id: string): CaseStudy | undefined =>
  caseStudies.find((c) => c.id === id);
