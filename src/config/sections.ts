import type { SectionsConfig } from "@/types/site";

const allEnabled = {
  hero: true,
  problem: true,
  solution: true,
  services: true,
  process: true,
  differentials: true,
  trust: true,
  audience: true,
  portfolio: true,
  location: true,
  faq: true,
  cta: true
};

export const sectionsByModel: Record<string, SectionsConfig> = {
  local: {
    order: ["hero", "problem", "solution", "services", "process", "differentials", "trust", "audience", "location", "faq", "cta"],
    enabled: { ...allEnabled, portfolio: false },
    variants: {
      hero: "split-right",
      problem: "numbered-grid",
      solution: "feature-plus",
      services: "cards",
      process: "horizontal",
      differentials: "icons",
      trust: "commitments",
      audience: "list",
      location: "split",
      faq: "cards",
      cta: "band"
    }
  },
  premium: {
    order: ["hero", "solution", "services", "portfolio", "problem", "process", "differentials", "trust", "audience", "location", "faq", "cta"],
    enabled: { ...allEnabled },
    variants: {
      hero: "editorial",
      solution: "split",
      services: "editorial-list",
      portfolio: "mosaic",
      problem: "editorial-list",
      process: "vertical",
      differentials: "list",
      trust: "decision-support",
      audience: "horizontal-lines",
      location: "split",
      faq: "horizontal-lines",
      cta: "with-media"
    }
  },
  authority: {
    order: ["hero", "trust", "problem", "services", "solution", "process", "differentials", "audience", "location", "faq", "cta"],
    enabled: { ...allEnabled, portfolio: false },
    variants: {
      hero: "framed-media",
      trust: "commitments",
      problem: "split",
      services: "numbered-grid",
      solution: "feature-plus",
      process: "numbered",
      differentials: "comparison",
      audience: "cards",
      location: "split",
      faq: "cards",
      cta: "inverted"
    }
  }
};
