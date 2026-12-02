import type { ViewStyle } from 'react-native';

/** Semantic color variant for the switch track when checked. */
export type SwitchVariant = 'primary' | 'secondary' | 'success' | 'error' | 'info';

/** Switch size controlling track dimensions and label font size. */
export type SwitchSize = 'sm' | 'md' | 'lg';

/** Position of the label relative to the switch track. */
export type SwitchLabelPosition = 'left' | 'right';

/** Props for the {@link Switch} component. */
export interface SwitchProps {
  /** Semantic color variant for the checked state. Defaults to `"primary"`. */
  variant?: SwitchVariant;
  /** Switch size. Defaults to `"md"`. */
  size?: SwitchSize;
  /** Whether the switch is on. */
  checked?: boolean;
  /** Callback fired when the checked state changes. */
  onCheckedChange?: (checked: boolean) => void;
  /** Whether the switch is disabled. */
  disabled?: boolean;
  /** Text label displayed next to the switch. */
  label?: string;
  /** Position of the label relative to the track. Defaults to `"right"`. */
  labelPosition?: SwitchLabelPosition;
  /** Additional style applied to the root container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
