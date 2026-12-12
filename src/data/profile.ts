/**
 * Canonical profile data for Muhammad Imran Syafi.
 * Single source of truth for hero, SEO, JSON-LD, footer and contact surfaces.
 * Never add a phone-contact field here.
 */

export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  period: string;
  honours: string;
  credential: string;
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  title: string;
  description: string;
  location: string;
  /** Compact location used in JSON-LD `address`. */
  addressLocality: string;
  addressCountry: string;
  timezone: string;
  email: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  domain: string;
  siteUrl: string;
  summary: string;
  availability: string;
  impactMetrics: ImpactMetric[];
  education: EducationEntry[];
  certifications: string[];
  achievements: string[];
  interests: string[];
}

export const profile: Profile = {
  name: "Muhammad Imran Syafi",
  shortName: "Imran Syafi",
  role: "Senior Data Engineer",
  title: "Muhammad Imran Syafi — Senior Data Engineer",
  description:
    "Senior Data Engineer with 8+ years building enterprise Databricks/AWS/Azure lakehouses, SAP ECC/BW finance automation and governed CI/CD platforms. Based in Malaysia (UTC+8), open to fully remote roles.",
  location: "Selangor / Kuala Lumpur, Malaysia",
  addressLocality: "Selangor",
  addressCountry: "Malaysia",
  timezone: "UTC+8",
  email: "imranshaiedi@gmail.com",
  linkedin: "https://www.linkedin.com/in/imran-syafi/",
  github: "https://github.com/imranshaiedi-byte",
  resumeUrl: "/Imran_Syafi_Resume.pdf",
  domain: "portfolio.merong.app",
  siteUrl: "https://portfolio.merong.app",
  summary:
    "Senior Data Engineer with 8+ years architecting enterprise lakehouse platforms on Databricks, AWS and Azure — serving as technical owner for a 10-engineer finance data platform team, automating SAP ECC/BW management reporting, and enforcing CI/CD and Unity Catalog governance across Medallion pipelines.",
  availability: "Open to fully remote & KL/Selangor senior data engineering roles",
  impactMetrics: [
    {
      value: "8+ yrs",
      label: "Platform Experience",
      detail: "Enterprise data engineering across finance, martech and food-tech",
    },
    {
      value: "10",
      label: "Engineer Platform",
      detail: "Technical owner & primary codebase gatekeeper at Averis",
    },
    {
      value: "72%",
      label: "Faster Month-End",
      detail: "~67 min → 17–19 min; heaviest stage ~45 min → <3 min, zero variance",
    },
    {
      value: "1,000+",
      label: "PRs Governed",
      detail: ">50% personally reviewed and gated across production repos",
    },
    {
      value: "180+",
      label: "Lambdas Hardened",
      detail: "Secrets Manager & Parameter Store replacing hardcoded keys",
    },
    {
      value: "400+",
      label: "Hours/Yr Saved",
      detail: "Python optimization & 75% faster reporting at Foodpanda MY",
    },
  ],
  education: [
    {
      degree: "B.Eng Mechanical Engineering (Honours)",
      institution: "RMIT University",
      location: "Melbourne, Australia",
      period: "July 2018",
      honours: "First Class Honours",
      credential: "Board of Engineers Malaysia (BEM)",
    },
  ],
  certifications: [
    "Google Data Analytics Professional Certificate – Foundations",
    "Data Science on Google Cloud Platform: Designing Data Warehouses",
    "The Complete SQL Bootcamp: Go from Zero to Hero",
  ],
  achievements: [
    "Second Place — Dota 2 ASEAN Games Australia (RMIT University)",
  ],
  interests: [
    "Technology",
    "Machine Learning",
    "Artificial Intelligence",
    "Competitive E-Sports (Dota 2, Valorant, CS2, Overwatch 2)",
  ],
};

export default profile;
