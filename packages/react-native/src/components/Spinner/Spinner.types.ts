import type { ViewProps, ViewStyle } from 'react-native';

/** Spinner size controlling the indicator dimensions. */
export type SpinnerSize = 'sm' | 'md' | 'lg';

/** Semantic color variant for the spinner, or `"current"` to inherit the parent color. */
export type SpinnerVariant = 'primary' | 'secondary' | 'neutral' | 'current';

/** Props for the {@link Spinner} component. */
export interface SpinnerProps extends Omit<ViewProps, 'style'> {
  /** Spinner size. Defaults to `"md"`. */
  size?: SpinnerSize;
  /** Semantic color variant. Defaults to `"current"`. */
  variant?: SpinnerVariant;
  /** Explicit color override. Takes precedence over variant. */
  color?: string;
  /** Additional style applied to the spinner container. */
  style?: ViewStyle;
}
