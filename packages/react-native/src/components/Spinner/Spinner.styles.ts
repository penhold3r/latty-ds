import type { ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { SpinnerSize, SpinnerVariant } from './Spinner.types';

const SIZE_MAP: Record<SpinnerSize, number> = {
  sm: 12,
  md: 16,
  lg: 24
};

export function getSpinnerDimension(size: SpinnerSize): number {
  return SIZE_MAP[size];
}

export function getSpinnerNativeSize(size: SpinnerSize): 'small' | 'large' {
  return SIZE_MAP[size] > 20 ? 'large' : 'small';
}

export function resolveSpinnerColor(variant: SpinnerVariant, theme: LattyTheme): string | undefined {
  if (variant === 'current') return undefined;
  return theme.semantic.text[variant];
}

export function createSpinnerStyle(size: SpinnerSize): ViewStyle {
  const dim = SIZE_MAP[size];
  return { width: dim, height: dim };
}
