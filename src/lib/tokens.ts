import type { IdentityConfig } from "@/types/site";

export function identityStyle(identity: IdentityConfig) {
  const { colors, fonts, shape, spacing } = identity;
  return [
    `--color-primary:${colors.primary}`,
    `--color-primary-contrast:${colors.primaryContrast}`,
    `--color-secondary:${colors.secondary}`,
    `--color-accent:${colors.accent}`,
    `--color-background:${colors.background}`,
    `--color-surface:${colors.surface}`,
    `--color-surface-alt:${colors.surfaceAlt}`,
    `--color-text:${colors.text}`,
    `--color-text-muted:${colors.textMuted}`,
    `--color-border:${colors.border}`,
    `--font-heading:${fonts.heading}`,
    `--font-body:${fonts.body}`,
    `--font-accent:${fonts.accent}`,
    `--radius-small:${shape.radiusSmall}`,
    `--radius-medium:${shape.radiusMedium}`,
    `--radius-large:${shape.radiusLarge}`,
    `--button-radius:${shape.buttonRadius}`,
    `--section-spacing:${spacing.section}`,
    `--grid-gap:${spacing.gap}`
  ].join(";");
}
