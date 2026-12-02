import type { ViewStyle } from 'react-native';

/** Semantic color variant for the radio when selected. */
export type RadioVariant = 'primary' | 'secondary' | 'success' | 'error' | 'info';

/** Radio size controlling the circle and label dimensions. */
export type RadioSize = 'sm' | 'md' | 'lg';

/** Position of the label relative to the radio circle. */
export type RadioLabelPosition = 'left' | 'right';

/** Layout direction for a radio group. */
export type RadioGroupOrientation = 'horizontal' | 'vertical';

/** Props for the {@link Radio} component. */
export interface RadioProps {
  /** Semantic color variant for the selected state. Defaults to `"primary"`. */
  variant?: RadioVariant;
  /** Radio size. Defaults to `"md"`. */
  size?: RadioSize;
  /** The value this radio represents within its group. */
  value: string;
  /** Whether this radio is currently selected. */
  checked?: boolean;
  /** Callback fired when this radio is pressed. */
  onPress?: (value: string) => void;
  /** Whether the radio is disabled. */
  disabled?: boolean;
  /** Text label displayed next to the radio circle. */
  label?: string;
  /** Position of the label relative to the circle. Defaults to `"right"`. */
  labelPosition?: RadioLabelPosition;
  /** Additional style applied to the root container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}

/** Props for the {@link RadioGroup} component. */
export interface RadioGroupProps {
  /** Currently selected value. */
  value?: string;
  /** Callback fired when the selected value changes. */
  onValueChange?: (value: string) => void;
  /** Semantic color variant propagated to child radios. Defaults to `"primary"`. */
  variant?: RadioVariant;
  /** Radio size propagated to child radios. Defaults to `"md"`. */
  size?: RadioSize;
  /** Whether all radios in the group are disabled. */
  disabled?: boolean;
  /** Layout direction for the group. Defaults to `"vertical"`. */
  orientation?: RadioGroupOrientation;
  /** Accessible label for the radio group. */
  label?: string;
  /** Additional style applied to the group container. */
  style?: ViewStyle;
  /** Radio children. */
  children?: React.ReactNode;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
