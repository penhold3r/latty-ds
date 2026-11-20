import {
  resolveColors,
  resolveSpacing,
  resolveBorder,
  resolveTypography,
  resolveDuration,
  resolveElevation,
  type ColorPalette,
  type ResolvedSpacing,
  type ResolvedBorder,
  type ResolvedTypography,
  type ResolvedDuration,
  type NativeShadow
} from './resolve';
import { resolveSemanticTokens, type SemanticTokens } from './semantic';

/** Complete resolved theme object consumed by React Native components. */
export interface LattyTheme {
  /** Primitive color palette with all tints and shades. */
  colors: ColorPalette;
  /** Spacing scale in pixels. */
  spacing: ResolvedSpacing;
  /** Border radius, width, and focus ring values. */
  border: ResolvedBorder;
  /** Typography settings including font family. */
  typography: ResolvedTypography;
  /** Animation duration values in milliseconds. */
  duration: ResolvedDuration;
  /** Elevation levels mapped to native shadow properties. */
  elevation: Record<number, NativeShadow>;
  /** Semantic color tokens resolved for the active color scheme. */
  semantic: SemanticTokens;
}

/** Color scheme preference: explicit light/dark or follow the system setting. */
export type ColorScheme = 'light' | 'dark' | 'system';

/**
 * Builds the elevation map for levels 0 through 5.
 * @returns Map of elevation levels to native shadow properties.
 */
function buildElevationMap(): Record<number, NativeShadow> {
  const map: Record<number, NativeShadow> = {};
  for (let i = 0; i <= 5; i++) {
    map[i] = resolveElevation(i);
  }
  return map;
}

/**
 * Creates a pair of fully resolved themes for light and dark color schemes.
 * Primitive tokens (colors, spacing, border, typography, duration, elevation) are shared;
 * only semantic tokens differ between schemes.
 * @returns Light and dark theme objects.
 */
export function createTheme(): { light: LattyTheme; dark: LattyTheme } {
  const colors = resolveColors();
  const spacing = resolveSpacing();
  const border = resolveBorder();
  const typography = resolveTypography();
  const duration = resolveDuration();
  const elevation = buildElevationMap();
  const { light, dark } = resolveSemanticTokens();

  const base = { colors, spacing, border, typography, duration, elevation };

  return {
    light: { ...base, semantic: light },
    dark: { ...base, semantic: dark }
  };
}
