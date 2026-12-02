import type { ViewStyle } from 'react-native';

/** Semantic color variant for the checkbox when checked. */
export type CheckboxVariant = 'primary' | 'secondary' | 'success' | 'error' | 'info';

/** Checkbox size controlling the box and label dimensions. */
export type CheckboxSize = 'sm' | 'md' | 'lg';

/** Position of the label relative to the checkbox box. */
export type CheckboxLabelPosition = 'left' | 'right';

/** Props for the {@link Checkbox} component. */
export interface CheckboxProps {
  /** Semantic color variant for the checked state. Defaults to `"primary"`. */
  variant?: CheckboxVariant;
  /** Checkbox size. Defaults to `"md"`. */
  size?: CheckboxSize;
  /** Whether the checkbox is checked. */
  checked?: boolean;
  /** Whether the checkbox displays an indeterminate mark instead of a check. */
  indeterminate?: boolean;
  /** Callback fired when the checked state changes. */
  onCheckedChange?: (checked: boolean) => void;
  /** Whether the checkbox is disabled. */
  disabled?: boolean;
  /** Text label displayed next to the checkbox. */
  label?: string;
  /** Position of the label relative to the box. Defaults to `"right"`. */
  labelPosition?: CheckboxLabelPosition;
  /** Additional style applied to the root container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
