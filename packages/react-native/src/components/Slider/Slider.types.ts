import type { ViewStyle } from 'react-native';

/** Size variant for the slider. */
export type SliderSize = 'sm' | 'md' | 'lg';

/** Props for the {@link Slider} component. */
export interface SliderProps {
  /** Current value. */
  value?: number;
  /** Minimum value. Defaults to `0`. */
  min?: number;
  /** Maximum value. Defaults to `100`. */
  max?: number;
  /** Step increment. Defaults to `1`. */
  step?: number;
  /** Size variant. Defaults to `"md"`. */
  size?: SliderSize;
  /** Whether the slider is disabled. */
  disabled?: boolean;
  /** Accessible label for the slider. */
  label?: string;
  /** Callback fired when the value changes. */
  onValueChange?: (value: number) => void;
  /** Additional style applied to the slider container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
