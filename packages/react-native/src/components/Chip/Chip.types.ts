import type { ViewStyle } from 'react-native';

/** Semantic color variant for the chip. */
export type ChipVariant = 'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'error' | 'info';

/** Chip size controlling padding, font size, and icon size. */
export type ChipSize = 'sm' | 'md' | 'lg';

/** Visual appearance of the chip. */
export type ChipAppearance = 'filled' | 'outlined';

/** Props for the {@link Chip} component. */
export interface ChipProps {
  /** Semantic color variant. Defaults to `"primary"`. */
  variant?: ChipVariant;
  /** Chip size. Defaults to `"md"`. */
  size?: ChipSize;
  /** Visual appearance. Defaults to `"filled"`. */
  appearance?: ChipAppearance;
  /** Whether the chip is disabled. */
  disabled?: boolean;
  /** Whether the chip shows a delete button. */
  deletable?: boolean;
  /** Callback fired when the delete button is pressed. */
  onDelete?: () => void;
  /** Whether the chip is selectable (toggleable). */
  selectable?: boolean;
  /** Whether the chip is currently selected (when selectable). */
  selected?: boolean;
  /** Callback fired when a selectable chip is toggled. */
  onSelectedChange?: (selected: boolean) => void;
  /** Callback fired when the chip itself is pressed. */
  onPress?: () => void;
  /** Additional style applied to the chip container. */
  style?: ViewStyle;
  /** Chip label text or custom content. */
  children?: React.ReactNode;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
