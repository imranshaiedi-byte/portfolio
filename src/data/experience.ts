/**
 * Full-fidelity career history. Each role may contain `groups`
 * (sub-headings with bullets) — e.g. 2X Marketing splits into
 * GoTo / Internal 2X / Hexagon engagements.
 */

export interface ExperienceGroup {
  heading: string;
  bullets: string[];
}

export interface HighlightMetric {
  value: string;
  label: string;
}

export interface ExperienceRole {
  company: string;
  role: string;
  location: string;
  period: string;
  /** Short, scannable role summary. */
  summary: string;
  highlightMetrics: HighlightMetric[];
  /** Present when the company has distinct workstreams/engagements. */
  groups?: ExperienceGroup[];
  /** Top-level bullets when there are no groups. */
  bullets?: string[];
  tags: string[];
  accent: "gold" | "emerald" | "bronze" | "silver";
  /** slug of a linked case study, when one exists. */
  caseStudySlug?: string;
}

export const experience: ExperienceRole[] = [
  {
    company: "Averis Sdn Bhd",
    role: "Senior Data Engineer",
    location: "Bangsar South, Kuala Lumpur",
    period: "2026 — Present",
    summary:
      "Technical owner and primary codebase gatekeeper for a 10-engineer enterprise finance data platform. Architecting a config-driven Databricks/AWS lakehouse that replaced manual Excel month-end close with governed, self-service Medallion reporting.",
    highlightMetrics: [
      { value: "10 engineers", label: "Platform codebase gated" },
      { value: "1,000+ PRs", label: ">50% gated by Imran" },
      { value: "72% faster", label: "~67m → 17–19m refresh" },
      { value: "20+", label: "AI/BI dashboards shipped" },
    ],
    groups: [
      {
        heading: "Technical Leadership & Team Enablement",
        bullets: [
          "Primary codebase gatekeeper for a 10-engineer enterprise finance data platform team — architecture reviews, release governance, and >50% of 1,000+ merged repository PRs.",
          "Led multi-engineer delivery of 20+ production Databricks AI/BI dashboards and automated management reporting packs across cost, sales, cash/working capital and reconciliation workstreams.",
          "Designed structured technical interviews for data engineering hiring; onboarded new joiners onto the platform.",
        ],
      },
      {
        heading: "Enterprise Finance Data Modeling & Self-Service Analytics",
        bullets: [
          "Replaced manual Excel month-end close packs with a unified Databricks Medallion data model on shared upstream facts — automating multi-BU P&L, cost, and Actual vs Forecast vs Budget (MTD/YTD) variance reporting.",
          "Engineered an auditable FIFO inventory & COGS model (rolling monthly chain, EBITDA, isolated Actual/Forecast/Budget lanes); migrated Country Mix/WACC reporting to SAP BW with line-by-line P&L reconciliation.",
          "Launched a governed self-service semantic layer of 20+ Unity Catalog metric views with standardised reporting contracts across sales, cost and production — removing custom table-build bottlenecks for Finance.",
        ],
      },
      {
        heading: "Lakehouse Architecture, Performance & Data Governance",
        bullets: [
          "Architected a config-driven Bronze/Silver/Gold lakehouse on Databricks and AWS S3 (Auto Loader, Lakeflow Declarative Pipelines/DLT, DABs) integrating SAP ECC, SAP BW and automated email-ingested Finance planning workbooks.",
          "Refactored a monolith into modular, domain-isolated project trees with shared SAP BW and email ingestion — onboarding a second business unit with zero disruption to production Finance workloads.",
          "Built a one-job, rollback-safe prod-to-sandbox Unity Catalog sync pipeline for instant environment provisioning and effortless catalog resets after engineering simulations.",
          "Slashed month-end refresh from ~67-minute peak to 17–19 minutes (heaviest stage ~45 → <3 minutes) by refactoring reusable stages and consolidating 54 tasks into 17 with zero output variance.",
          "Centralised GL, cost-centre and profit-centre hierarchy mappings into config-driven rules with automated coverage alerts and SAP ECC vs SAP BW reconciliation traceable to the exact source file.",
        ],
      },
      {
        heading: "CI/CD Automation, Security & Engineering Quality",
        bullets: [
          "Built end-to-end GitHub Actions and Databricks Asset Bundle CI/CD across dev, pre-prod and prod — branch protection, pre-prod promotion gates and automated release tagging.",
        ],
      },
    ],
    tags: [
      "Databricks",
      "Unity Catalog",
      "Lakeflow (DLT)",
      "Auto Loader",
      "Asset Bundles",
      "SAP ECC / BW",
      "AWS S3",
      "GitHub Actions",
      "Medallion Architecture",
      "PySpark",
    ],
    accent: "gold",
    caseStudySlug: "averis-lakehouse",
  },
  {
    company: "2X Marketing",
    role: "Data Operations Specialist → Software Engineer",
    location: "TTDI, Kuala Lumpur · Fully Remote (GoTo)",
    period: "2024 — 2026",
    summary:
      "Progressed from Data Operations Specialist to Software Engineer operating fully remote for GoTo's distributed stakeholders — owning strategic AWS/Databricks infrastructure, internal platform engineering, and a greenfield warehouse build for Hexagon (55+ solutions delivered at NPS 10).",
    highlightMetrics: [
      { value: "55+ solutions", label: "Delivered for GoTo" },
      { value: "NPS 10", label: "Client score, Oct 2024" },
      { value: "180+ Lambdas", label: "Security hardened" },
      { value: "7 platforms", label: "Unified for Hexagon" },
    ],
    groups: [
      {
        heading: "GoTo Client Engagement — Client Delivery & Technical Leadership",
        bullets: [
          "Delivered 55+ technical solutions across AWS, Databricks, Marketo, Syncari and Pendo, managing concurrent stakeholder requests to quality standards and deadlines.",
          "Achieved NPS score of 10 (October 2024) for client satisfaction and service excellence; transitioned Data Operations → Software Engineer, owning strategic high-impact infrastructure.",
        ],
      },
      {
        heading: "GoTo — Infrastructure & Pipeline Engineering",
        bullets: [
          "Engineered the end-to-end GoTo Rescue+ in-product expansion pipeline, implementing the company-first 1-Click MQL Process within Pendo guides — live in Rescue Admin Center and WebTC with company-wide recognition.",
          "Led AWS migration from Marketo P1 to P2 across 150+ Lambda functions with zero downtime, plus comprehensive security upgrades.",
          "Conducted API key audits and deployed AWS Secrets Manager & Parameter Store across 180+ Lambda functions, replacing hardcoded credentials.",
          "Designed custom ingestion using Syncari Synapse and AWS S3 with PostgreSQL loading; built a cloud-native toggle between Marketo P1 and P2 resources.",
          "Built pipeline Web API → AWS Lambda → Databricks → Marketo REST API → Syncari with zero downtime and high data fidelity during migration.",
        ],
      },
      {
        heading: "GoTo — Data Integration, Optimisation & Mentorship",
        bullets: [
          "Integrated health-score data into Marketo for all GoTo products, enabling sophisticated segmentation and campaign targeting.",
          "Optimised Databricks jobs (TrimPartition strategies) and built DynamoDB retry/queuing for resilient Syncari payload processing; monitored jobs via CloudWatch, EventBridge and Azure Databricks.",
          "Mentored and onboarded 3 junior engineers — full AWS/Databricks capability within 2 weeks — with bi-weekly touchpoints toward autonomous client delivery.",
        ],
      },
      {
        heading: "Internal 2X Operations — Engineering Excellence & Strategy",
        bullets: [
          "Implemented SQL best practices achieving full team adoption; spearheaded refactoring of 170 BigQuery SQL scripts — improving performance, reducing cloud cost and simplifying maintenance.",
          "Cultivated GitHub-based CI/CD, PR reviews and clear code ownership for higher code quality and deployment consistency.",
          "Led technical hiring (140+ resume screenings, assessments, interviews); scoped solutions for new engagements/renewals and owned manpower allocation across clients.",
        ],
      },
      {
        heading: "Hexagon Client Engagement",
        bullets: [
          "Led end-to-end transformation from zero data warehouse to a fully centralised ETL and warehousing solution, integrating 7 platforms into a unified warehouse with Fivetran and REST APIs.",
        ],
      },
    ],
    tags: [
      "AWS Lambda",
      "Secrets Manager",
      "Databricks",
      "Marketo",
      "Syncari",
      "Pendo",
      "BigQuery",
      "Fivetran",
      "CloudWatch",
      "GitHub Actions",
    ],
    accent: "emerald",
    caseStudySlug: "goto-cloud-migration",
  },
  {
    company: "Foodpanda MY",
    role: "Data Analyst",
    location: "Bangsar South, Kuala Lumpur",
    period: "2022 — 2024",
    summary:
      "BigQuery analytics and BI that supported a 15% revenue increase — Halal-compliance and rider-economics dashboards, 400+ hours/year of automation, and a predictive ML model for incentive targeting.",
    highlightMetrics: [
      { value: "+15% revenue", label: "Insights contributed" },
      { value: "400+ hrs/yr", label: "Automated away" },
      { value: "75% faster", label: "Reporting turnaround" },
      { value: "−50% errors", label: "After data cleaning" },
    ],
    groups: [
      {
        heading: "Data Analytics & Business Intelligence",
        bullets: [
          "Analysed historical BigQuery data to identify business trends and actionable insights, contributing to a 15% revenue increase.",
          "Built and maintained Tableau dashboards monitoring JAKIM Halal certification compliance — enabling the successful launch of the Bekal food delivery service.",
          "Created Zone Segmentation dashboard tracking rider delay and idle-time KPIs, optimising rider supply and incentives at zone level.",
          "Implemented Rider Segmentation by lifecycle stage for targeted incentive programmes improving rider retention.",
        ],
      },
      {
        heading: "Data Engineering & Automation",
        bullets: [
          "Migrated 7 large BigQuery tables to new sources within deadline as part of a company-wide warehouse restructuring.",
          "Optimised Python processes saving 400+ man-hours annually; built Connected Sheets automated reporting generating reports 75% faster.",
          "Led a company-wide data-cleaning initiative reducing reporting errors by 50% for more informed decision-making.",
        ],
      },
      {
        heading: "Machine Learning & Advanced Analytics",
        bullets: [
          "Engineered a predictive ML model for customer ethnicity determination, significantly enhancing precision of voucher and promotional incentive targeting.",
        ],
      },
    ],
    tags: ["BigQuery", "SQL", "Tableau", "Python", "Pandas", "Connected Sheets", "Machine Learning"],
    accent: "bronze",
    caseStudySlug: "foodpanda-analytics-ml",
  },
  {
    company: "Sapura Pinewell",
    role: "Piping Engineer",
    location: "KLCC, Kuala Lumpur",
    period: "2018 — 2022",
    summary:
      "Mechanical/piping engineering across offshore campaigns — leading a 45-person night-shift crew to deliver the PFLNG1 KBB campaign 5% ahead of schedule with an unbroken safety record.",
    highlightMetrics: [
      { value: "45-person crew", label: "Night shift led (PFLNG1 KBB)" },
      { value: "5% ahead", label: "40-day recovery plan delivered early" },
      { value: "Zero incidents", label: "PEGAGA WHP line walk & load-out" },
    ],
    bullets: [
      "Managed a 45-person night shift crew during the PFLNG1 KBB Offshore Campaign, executing a 40-day recovery plan under strict safety protocols — completing the project 5% ahead of schedule.",
      "Coordinated line walk of PEGAGA WHP with a 5-person crew at OMSB Kuching, identifying and addressing issues for a successful load-out with zero safety incidents.",
      "Mobilised offshore workers for punch-list clearance adhering to strict COVID-19 government SOPs; prepared weekly meeting minutes tracking project actions.",
    ],
    tags: ["Offshore Engineering", "Crew Leadership", "Safety Management", "Project Delivery"],
    accent: "silver",
  },
];

export default experience;
