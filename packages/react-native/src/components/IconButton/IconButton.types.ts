import type { PressableProps, ViewStyle } from 'react-native';
import type { LattyIconName } from '@latty-ds/icons/data';
import type { ButtonVariant, ButtonAppearance, ButtonSize } from '../Button/Button.types';

export interface IconButtonProps extends Omit<PressableProps, 'style' | 'children'> {
  icon: LattyIconName;
  variant?: ButtonVariant;
  appearance?: ButtonAppearance;
  size?: ButtonSize;
  loading?: boolean;
  style?: ViewStyle;
  accessibilityLabel: string;
}
