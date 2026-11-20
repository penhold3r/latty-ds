import type { PressableProps, ViewStyle } from 'react-native';
import type { LattyIconName } from '@latty-ds/icons/data';

/** Semantic color variant for the button. */
export type ButtonVariant = 'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'error' | 'info';

/** Visual appearance style of the button. */
export type ButtonAppearance = 'filled' | 'outlined' | 'ghost';

/** Button size controlling height, padding, and font size. */
export type ButtonSize = 'sm' | 'md' | 'lg';

/** Props for the {@link Button} component. */
export interface ButtonProps extends Omit<PressableProps, 'style' | 'children'> {
  /** Semantic color variant. Defaults to `"primary"`. */
  variant?: ButtonVariant;
  /** Visual appearance. Defaults to `"filled"`. */
  appearance?: ButtonAppearance;
  /** Button size. Defaults to `"md"`. */
  size?: ButtonSize;
  /** Shows a loading spinner and disables interaction. */
  loading?: boolean;
  /** Stretches the button to fill its container width. */
  fullWidth?: boolean;
  /** Icon displayed before the label. */
  iconStart?: LattyIconName;
  /** Icon displayed after the label. */
  iconEnd?: LattyIconName;
  /** Additional style applied to the button container. */
  style?: ViewStyle;
  /** Button label text or custom content. */
  children?: React.ReactNode;
}
