import type { PressableProps, ViewStyle } from 'react-native';
import type { LattyIconName } from '@latty-ds/icons/data';

export type ButtonVariant = 'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'error' | 'info';

export type ButtonAppearance = 'filled' | 'outlined' | 'ghost';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<PressableProps, 'style' | 'children'> {
  variant?: ButtonVariant;
  appearance?: ButtonAppearance;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  iconStart?: LattyIconName;
  iconEnd?: LattyIconName;
  style?: ViewStyle;
  children?: React.ReactNode;
}
