import type { ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { SpinnerSize, SpinnerVariant } from './Spinner.types';

const SIZE_MAP: Record<SpinnerSize, number> = {
  sm: 12,
  md: 16,
  lg: 24
};

/**
 * Returns the pixel dimension for a spinner size.
 * @param size - Spinner size key.
 * @returns Width and height in pixels.
 */
export function getSpinnerDimension(size: SpinnerSize): number {
  return SIZE_MAP[size];
}

/**
 * Maps a spinner size to the React Native ActivityIndicator native size prop.
 * @param size - Spinner size key.
 * @returns Native ActivityIndicator size.
 */
export function getSpinnerNativeSize(size: SpinnerSize): 'small' | 'large' {
  return SIZE_MAP[size] > 20 ? 'large' : 'small';
}

/**
 * Resolves the spinner color from a semantic variant.
 * Returns undefined for `"current"` to inherit the parent color.
 * @param variant - Semantic color variant.
 * @param theme - Active Latty theme.
 * @returns Resolved hex color, or undefined for inherited color.
 */
export function resolveSpinnerColor(variant: SpinnerVariant, theme: LattyTheme): string | undefined {
  if (variant === 'current') return undefined;
  return theme.semantic.text[variant];
}

/**
 * Creates the container ViewStyle for a Spinner with constrained dimensions.
 * @param size - Spinner size key.
 * @returns Spinner container style object.
 */
export function createSpinnerStyle(size: SpinnerSize): ViewStyle {
  const dim = SIZE_MAP[size];
  return { width: dim, height: dim };
}
