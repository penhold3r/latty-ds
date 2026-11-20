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

export interface LattyTheme {
  colors: ColorPalette;
  spacing: ResolvedSpacing;
  border: ResolvedBorder;
  typography: ResolvedTypography;
  duration: ResolvedDuration;
  elevation: Record<number, NativeShadow>;
  semantic: SemanticTokens;
}

export type ColorScheme = 'light' | 'dark' | 'system';

function buildElevationMap(): Record<number, NativeShadow> {
  const map: Record<number, NativeShadow> = {};
  for (let i = 0; i <= 5; i++) {
    map[i] = resolveElevation(i);
  }
  return map;
}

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
