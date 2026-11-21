import type { ViewStyle } from 'react-native';

/** Semantic color variant for the progress bar. */
export type ProgressVariant = 'primary' | 'success' | 'warning' | 'error' | 'neutral';

/** Size variant for the progress bar. */
export type ProgressSize = 'sm' | 'md' | 'lg';

/** Props for the {@link Progress} component. */
export interface ProgressProps {
  /** Current value (0 to `max`). */
  value?: number;
  /** Maximum value. Defaults to `100`. */
  max?: number;
  /** Semantic color variant. Defaults to `"primary"`. */
  variant?: ProgressVariant;
  /** Size variant. Defaults to `"md"`. */
  size?: ProgressSize;
  /** Accessible label for the progress bar. */
  label?: string;
  /** Whether the bar shows an indeterminate state. */
  indeterminate?: boolean;
  /** Additional style applied to the progress container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
