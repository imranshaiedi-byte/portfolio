/**
 * Verified public Open Source & Community contributions sourced directly from GitHub
 * (github.com/imranshaiedi-byte). Only merged upstream PRs and authored public OSS repos.
 */

export interface OpenSourceContribution {
  id: string;
  kind: "Merged PR" | "Maintainer";
  repo: string;
  repoStars?: string;
  refLabel: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  url: string;
}

export const openSourceSummary = {
  eyebrow: "Open Source & Community",
  heading: "Shipping Upstream in AI Tooling & Developer Ecosystems",
  subtitle:
    "Contributing merged fixes, cross-platform tests, and open-source plugins across high-velocity TypeScript AI coding-agent ecosystems.",
  profileUrl: "https://github.com/imranshaiedi-byte",
};

export const openSourceContributions: OpenSourceContribution[] = [
  {
    id: "opencode-32446",
    kind: "Merged PR",
    repo: "anomalyco/opencode",
    repoStars: "232k+ ★",
    refLabel: "PR #32446",
    title: "Expose High/Max thinking variants for GLM-5.2",
    date: "Jun 2026",
    summary:
      "Carved out GLM-5.2 thinking-effort levels (high/max) inside ProviderTransform.variants() ahead of legacy GLM exclusions, resolving issue #32444 in one of the largest open-source AI coding agents.",
    tags: ["TypeScript", "AI Agents", "Provider Transform"],
    url: "https://github.com/anomalyco/opencode/pull/32446",
  },
  {
    id: "opencodex-6405",
    kind: "Merged PR",
    repo: "lidge-jun/opencodex",
    repoStars: "19k+ ★",
    refLabel: "PR #6405",
    title: "OpenCode/Kilo client export integration & Windows symlink test guard",
    date: "Oct 2026",
    summary:
      "Co-authored the OpenCode/Kilo client export implementation (preserving effective model limits, capabilities, and reasoning effort ladders) and landed cross-platform Windows regression test hardening (489/489 focused tests passing).",
    tags: ["TypeScript", "LLM Proxy", "Cross-Platform Testing"],
    url: "https://github.com/lidge-jun/opencodex/pull/6405",
  },
  {
    id: "merong-docs",
    kind: "Maintainer",
    repo: "imranshaiedi-byte/merong-docs",
    refLabel: "Open Source Plugin",
    title: "Merong Docs — Rich document previews for Paseo",
    date: "Dec 2026",
    summary:
      "Authored and maintain a read-only document preview plugin for Paseo supporting Markdown, PDF, DOCX, multi-sheet XLSX grids (merged cells, zoom/pan), and PPTX directly from chat links and workspace file trees, with EN & ZH-CN docs.",
    tags: ["TypeScript", "Paseo Plugin", "Document Viewers"],
    url: "https://github.com/imranshaiedi-byte/merong-docs",
  },
  {
    id: "paseo-omni-reader-5",
    kind: "Merged PR",
    repo: "Fu021/paseo-omni-reader",
    refLabel: "PR #5",
    title: "Compact, accessible & optional reply view toggle",
    date: "Dec 2026",
    summary:
      "Redesigned the enhanced-reply toggle into a quiet accessible icon control with tighter turn-footer spacing, a persistent showReplyToggle preference, and English + Simplified Chinese localization.",
    tags: ["TypeScript", "UI/UX", "i18n"],
    url: "https://github.com/Fu021/paseo-omni-reader/pull/5",
  },
];

export default openSourceContributions;
