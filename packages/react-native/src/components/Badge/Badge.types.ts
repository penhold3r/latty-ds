import type { ViewProps, ViewStyle } from 'react-native';

/** Semantic color variant for the badge. */
export type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'neutral';

/** Badge size controlling padding and font size. */
export type BadgeSize = 'sm' | 'md' | 'lg';

/** Visual appearance of the badge. */
export type BadgeAppearance = 'filled' | 'outlined';

/** Props for the {@link Badge} component. */
export interface BadgeProps extends Omit<ViewProps, 'style'> {
  /** Semantic color variant. Defaults to `"primary"`. */
  variant?: BadgeVariant;
  /** Badge size. Defaults to `"md"`. */
  size?: BadgeSize;
  /** Visual appearance. Defaults to `"filled"`. */
  appearance?: BadgeAppearance;
  /** Additional style applied to the badge container. */
  style?: ViewStyle;
  /** Badge label text or custom content. */
  children?: React.ReactNode;
}
