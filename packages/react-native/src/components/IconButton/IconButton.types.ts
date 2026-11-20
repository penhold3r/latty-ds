import type { PressableProps, ViewStyle } from 'react-native';
import type { LattyIconName } from '@latty-ds/icons/data';
import type { ButtonVariant, ButtonAppearance, ButtonSize } from '../Button/Button.types';

/** Props for the {@link IconButton} component. */
export interface IconButtonProps extends Omit<PressableProps, 'style' | 'children'> {
  /** Icon to display inside the square button. */
  icon: LattyIconName;
  /** Semantic color variant. Defaults to `"primary"`. */
  variant?: ButtonVariant;
  /** Visual appearance. Defaults to `"filled"`. */
  appearance?: ButtonAppearance;
  /** Button size. Defaults to `"md"`. */
  size?: ButtonSize;
  /** Shows a loading spinner and disables interaction. */
  loading?: boolean;
  /** Additional style applied to the button container. */
  style?: ViewStyle;
  /** Required accessibility label describing the button's action. */
  accessibilityLabel: string;
}
