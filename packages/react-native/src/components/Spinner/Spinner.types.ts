import type { ViewProps, ViewStyle } from 'react-native';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export type SpinnerVariant = 'primary' | 'secondary' | 'neutral' | 'current';

export interface SpinnerProps extends Omit<ViewProps, 'style'> {
  size?: SpinnerSize;
  variant?: SpinnerVariant;
  color?: string;
  style?: ViewStyle;
}
