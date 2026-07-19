export type SystemId = "local" | "premium" | "authority";

export type SectionKey =
  | "hero"
  | "problem"
  | "solution"
  | "services"
  | "process"
  | "differentials"
  | "trust"
  | "audience"
  | "portfolio"
  | "location"
  | "faq"
  | "cta";

export type HeroVariant =
  | "split-right"
  | "split-left"
  | "editorial"
  | "centered"
  | "framed-media"
  | "no-image";

export type SectionVariant =
  | HeroVariant
  | "cards"
  | "editorial-list"
  | "numbered-grid"
  | "icons"
  | "horizontal-lines"
  | "feature-plus"
  | "horizontal"
  | "vertical"
  | "numbered"
  | "progress"
  | "list"
  | "stats"
  | "comparison"
  | "commitments"
  | "decision-support"
  | "metrics"
  | "reviews"
  | "projects"
  | "grid"
  | "mosaic"
  | "featured-thumbs"
  | "carousel"
  | "before-after"
  | "band"
  | "split"
  | "centered-block"
  | "with-media"
  | "inverted";

export interface LinkItem {
  label: string;
  href: string;
}

export interface CompanyConfig {
  name: string;
  shortName: string;
  descriptor: string;
  segment: string;
  primaryService: string;
  audience: string;
  city: string;
  region: string;
  serviceArea: string[];
  address: string;
  businessHours: string;
  phoneDisplay: string;
  email: string;
  logo?: string;
  links: {
    website: string;
    instagram: string;
    maps: string;
  };
}

export interface WhatsAppConfig {
  number: string;
  defaultMessage: string;
  primaryMessage?: string;
  alternateMessage?: string;
  ctaPrimary: string;
  ctaAlternate: string;
  fallbackHref: string;
  floatingEnabled: boolean;
  mobileBarEnabled: boolean;
}

export interface IdentityConfig {
  id: SystemId;
  themeClass: string;
  mode: "light" | "dark";
  colors: {
    primary: string;
    primaryContrast: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    surfaceAlt: string;
    text: string;
    textMuted: string;
    border: string;
  };
  fonts: {
    heading: string;
    body: string;
    accent: string;
  };
  shape: {
    radiusSmall: string;
    radiusMedium: string;
    radiusLarge: string;
    buttonRadius: string;
  };
  spacing: {
    section: string;
    gap: string;
  };
}

export interface SeoConfig {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  locale: string;
  schemaType: "LocalBusiness" | "ProfessionalService";
}

export interface ContentItem {
  title: string;
  description: string;
  eyebrow?: string;
  meta?: string;
  icon?: "check" | "arrow" | "shield" | "clock" | "pin" | "spark";
}

export interface SectionContent {
  eyebrow?: string;
  title: string;
  description?: string;
  support?: string;
  items?: ContentItem[];
  ctaLabel?: string;
  ctaMessage?: string;
}

export interface HeroContent extends SectionContent {
  primaryCta: string;
  secondaryCta: string;
  secondaryHref: string;
  proofPoints: string[];
  media?: {
    src?: string;
    alt: string;
    position?: string;
    ratio?: "portrait" | "landscape" | "square";
    label?: string;
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PageContent {
  hero: HeroContent;
  problem: SectionContent;
  solution: SectionContent;
  services: SectionContent;
  process: SectionContent;
  differentials: SectionContent;
  trust: SectionContent;
  audience: SectionContent;
  portfolio: SectionContent;
  location: SectionContent;
  faq: SectionContent & { faqs: FaqItem[] };
  cta: SectionContent;
  footerDescription: string;
  microcopy: {
    ctaSupport: string;
    responseTime: string;
    privacy: string;
  };
}

export interface SectionsConfig {
  order: SectionKey[];
  enabled: Record<SectionKey, boolean>;
  variants: Partial<Record<SectionKey, SectionVariant>>;
}

export interface PageConfig {
  id: SystemId;
  path: string;
  label: string;
  isDemo: boolean;
  company: CompanyConfig;
  whatsapp: WhatsAppConfig;
  identity: IdentityConfig;
  seo: SeoConfig;
  navigation: LinkItem[];
  sections: SectionsConfig;
  content: PageContent;
}
