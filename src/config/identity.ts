import type { IdentityConfig } from "@/types/site";

export const identities: Record<string, IdentityConfig> = {
  local: {
    id: "local",
    themeClass: "theme-local",
    mode: "light",
    colors: {
      primary: "#0A5C4A",
      primaryContrast: "#FFFFFF",
      secondary: "#12372F",
      accent: "#E6A23C",
      background: "#F3F6F3",
      surface: "#FFFFFF",
      surfaceAlt: "#E3ECE7",
      text: "#10231E",
      textMuted: "#5C6D67",
      border: "#C9D6D0"
    },
    fonts: {
      heading: '"Arial Narrow", "Aptos Display", "Helvetica Neue", sans-serif',
      body: '"Aptos", "Segoe UI", Arial, sans-serif',
      accent: '"Aptos Mono", "SFMono-Regular", monospace'
    },
    shape: { radiusSmall: "0.35rem", radiusMedium: "0.75rem", radiusLarge: "1.25rem", buttonRadius: "0.45rem" },
    spacing: { section: "clamp(4.75rem, 9vw, 8.5rem)", gap: "clamp(1.1rem, 2.5vw, 2rem)" }
  },
  premium: {
    id: "premium",
    themeClass: "theme-premium",
    mode: "light",
    colors: {
      primary: "#5A2E22",
      primaryContrast: "#FFF9F0",
      secondary: "#261C18",
      accent: "#B16D43",
      background: "#F4EEE5",
      surface: "#FBF7F0",
      surfaceAlt: "#E7D9C8",
      text: "#251D18",
      textMuted: "#75675E",
      border: "#D4C5B5"
    },
    fonts: {
      heading: '"Iowan Old Style", "Baskerville", "Times New Roman", serif',
      body: '"Avenir Next", "Segoe UI", Arial, sans-serif',
      accent: '"Iowan Old Style", "Baskerville", serif'
    },
    shape: { radiusSmall: "0", radiusMedium: "0.2rem", radiusLarge: "0.4rem", buttonRadius: "999px" },
    spacing: { section: "clamp(5.5rem, 11vw, 10rem)", gap: "clamp(1.5rem, 3.5vw, 3rem)" }
  },
  authority: {
    id: "authority",
    themeClass: "theme-authority",
    mode: "light",
    colors: {
      primary: "#183B56",
      primaryContrast: "#FFFFFF",
      secondary: "#0E2436",
      accent: "#A8763E",
      background: "#F5F4F0",
      surface: "#FFFFFF",
      surfaceAlt: "#E8ECEE",
      text: "#172731",
      textMuted: "#62717A",
      border: "#CDD5D9"
    },
    fonts: {
      heading: '"Charter", "Iowan Old Style", Georgia, serif',
      body: '"Aptos", "Segoe UI", Arial, sans-serif',
      accent: '"Aptos", "Segoe UI", Arial, sans-serif'
    },
    shape: { radiusSmall: "0.25rem", radiusMedium: "0.55rem", radiusLarge: "0.9rem", buttonRadius: "0.35rem" },
    spacing: { section: "clamp(5rem, 9vw, 8.75rem)", gap: "clamp(1.15rem, 2.7vw, 2.25rem)" }
  }
};
