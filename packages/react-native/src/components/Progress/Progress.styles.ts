import type { ViewStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { ProgressSize, ProgressVariant } from './Progress.types';

const SIZE_MAP: Record<ProgressSize, number> = {
  sm: 4,
  md: 8,
  lg: 12
};

/**
 * Returns the bar height for a given progress size.
 * @param size - Progress size key.
 * @returns Height in pixels.
 */
export function getProgressHeight(size: ProgressSize): number {
  return SIZE_MAP[size];
}

/**
 * Resolves the fill color for a progress variant.
 * @param variant - Semantic color variant.
 * @param semantic - Resolved semantic tokens.
 * @returns Hex color string.
 */
export function getProgressColor(variant: ProgressVariant, semantic: SemanticTokens): string {
  if (variant === 'neutral') return semantic.interactive.neutralBg;
  const key = `${variant}Bg` as keyof SemanticTokens['interactive'];
  return semantic.interactive[key] ?? semantic.interactive.primaryBg;
}

/**
 * Creates the progress track ViewStyle.
 * @param size - Progress size key.
 * @param theme - Active Latty theme.
 * @returns Track style object.
 */
export function createProgressTrackStyle(size: ProgressSize, theme: LattyTheme): ViewStyle {
  const h = SIZE_MAP[size];
  return {
    height: h,
    borderRadius: h / 2,
    backgroundColor: theme.semantic.bg.subtle,
    overflow: 'hidden',
    width: '100%'
  };
}

/**
 * Creates the progress fill bar ViewStyle.
 * @param percentage - Fill percentage (0–100).
 * @param color - Fill color hex.
 * @param size - Progress size key.
 * @returns Fill bar style object.
 */
export function createProgressFillStyle(percentage: number, color: string, size: ProgressSize): ViewStyle {
  const h = SIZE_MAP[size];
  return {
    height: h,
    borderRadius: h / 2,
    backgroundColor: color,
    width: `${Math.min(100, Math.max(0, percentage))}%`
  };
}
