import type { TextInputProps, ViewStyle } from 'react-native';

/** Visual variant indicating the field's validation state. */
export type TextfieldVariant = 'default' | 'success' | 'warning' | 'error';

/** Textfield size controlling height, font size, and padding. */
export type TextfieldSize = 'sm' | 'md' | 'lg';

/** Props for the {@link Textfield} component. */
export interface TextfieldProps extends Omit<TextInputProps, 'style'> {
  /** Visual variant indicating validation state. Defaults to `"default"`. */
  variant?: TextfieldVariant;
  /** Field size. Defaults to `"md"`. */
  size?: TextfieldSize;
  /** Floating or static label displayed above the input. */
  label?: string;
  /** Helper text displayed below the input. */
  helperText?: string;
  /** Whether the field is disabled. */
  disabled?: boolean;
  /** Icon name displayed at the start of the input. */
  iconStart?: string;
  /** Whether to show a clear button when the field has content. */
  clearable?: boolean;
  /** Additional style applied to the outer container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
