import type { ViewProps, ViewStyle } from 'react-native';

export type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'neutral';

export type BadgeSize = 'sm' | 'md' | 'lg';

export type BadgeAppearance = 'filled' | 'outlined';

export interface BadgeProps extends Omit<ViewProps, 'style'> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  appearance?: BadgeAppearance;
  style?: ViewStyle;
  children?: React.ReactNode;
}
