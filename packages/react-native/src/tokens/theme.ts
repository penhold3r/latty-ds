import type { LattyConfig } from '@latty-ds/tokens/core';
import {
  buildFromConfig,
  resolveColorsFrom,
  resolveSpacingFrom,
  resolveBorderFrom,
  resolveTypographyFrom,
  resolveDurationFrom,
  resolveElevationFrom,
  resolveEasingFrom,
  resolveRadiusScale,
  resolveTypographyScale,
  resolveLayout,
  resolveState,
  type ColorPalette,
  type ResolvedSpacing,
  type ResolvedBorder,
  type ResolvedTypography,
  type ResolvedDuration,
  type ResolvedEasing,
  type RadiusScale,
  type TypographyScale,
  type LayoutTokens,
  type StateTokens,
  type NativeShadow
} from './resolve';
import { resolveSemanticTokensFrom, type SemanticTokens } from './semantic';

/** Complete resolved theme object consumed by React Native components. */
export interface LattyTheme {
  /** Primitive color palette with all tints and shades. */
  colors: ColorPalette;
  /** Spacing scale in pixels. */
  spacing: ResolvedSpacing;
  /** Border radius, width, and focus ring values. */
  border: ResolvedBorder & { radiusScale: RadiusScale };
  /** Typography settings including font family and type scale. */
  typography: ResolvedTypography & { scale: TypographyScale };
  /** Animation duration values in milliseconds. */
  duration: ResolvedDuration;
  /** Easing functions for React Native Animated API. */
  ease: ResolvedEasing;
  /** Elevation levels mapped to native shadow properties. */
  elevation: Record<number, NativeShadow>;
  /** Mobile-specific layout constants (padding, gaps, touch targets). */
  layout: LayoutTokens;
  /** State-related opacity values (disabled, pressed, scrim). */
  state: StateTokens;
  /** Semantic color tokens resolved for the active color scheme. */
  semantic: SemanticTokens;
}

/** Color scheme preference: explicit light/dark or follow the system setting. */
export type ColorScheme = 'light' | 'dark' | 'system';

/**
 * Builds the elevation map for levels 0–5 from a generated token set.
 * @param tokens - Generated token set containing elevation values.
 * @returns Map of elevation levels to native shadow properties.
 */
function buildElevationMap(tokens: import('@latty-ds/tokens/core').Tokens): Record<number, NativeShadow> {
  const map: Record<number, NativeShadow> = {};
  for (let i = 0; i <= 5; i++) {
    map[i] = resolveElevationFrom(tokens, i);
  }
  return map;
}

/**
 * Creates a pair of fully resolved themes for light and dark color schemes.
 * Primitive tokens (colors, spacing, border, typography, duration, elevation, ease) are shared.
 * Only semantic tokens differ between schemes.
 *
 * When called without a config (or with an empty one), uses the default palette
 * from tokens.config.json.
 *
 * Pass a config to customize colors, matching the web's configure() API.
 * ```ts
 * createTheme({ colors: { primary: '#4F46E5' } })
 * ```
 * @param config - Optional design system configuration with color overrides.
 * @returns Light and dark theme objects sharing primitive tokens.
 */
export function createTheme(config?: LattyConfig): { light: LattyTheme; dark: LattyTheme } {
  const tokens = buildFromConfig(config);

  const colors = resolveColorsFrom(tokens);
  const spacing = resolveSpacingFrom(tokens);
  const baseBorder = resolveBorderFrom(tokens);
  const border = { ...baseBorder, radiusScale: resolveRadiusScale(baseBorder.radius) };
  const baseTypography = resolveTypographyFrom(tokens);
  const typography = { ...baseTypography, scale: resolveTypographyScale() };
  const duration = resolveDurationFrom(tokens);
  const ease = resolveEasingFrom(tokens);
  const elevation = buildElevationMap(tokens);
  const { light, dark } = resolveSemanticTokensFrom(tokens);

  const layout = resolveLayout();
  const base = { colors, spacing, border, typography, duration, ease, elevation, layout };

  return {
    light: { ...base, state: resolveState('light'), semantic: light },
    dark: { ...base, state: resolveState('dark'), semantic: dark }
  };
}
