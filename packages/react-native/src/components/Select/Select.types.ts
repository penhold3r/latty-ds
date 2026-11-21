import type { ViewStyle } from 'react-native';

/** Size variant for the select trigger. */
export type SelectSize = 'sm' | 'md' | 'lg';

/** Semantic validation variant. */
export type SelectVariant = 'default' | 'success' | 'warning' | 'error';

/** A single option in the select list. */
export interface SelectOption {
  /** Unique value identifier. */
  value: string;
  /** Display label. */
  label: string;
  /** Whether the option is disabled. */
  disabled?: boolean;
  /** Secondary description shown below the label in the list. */
  description?: string;
  /** Icon name shown before the label. */
  icon?: string;
  /** Group heading for grouped options. */
  group?: string;
}

/** Props for the {@link Select} component. */
export interface SelectProps {
  /** Selected value (string for single, string array for multiple). */
  value?: string | string[];
  /** Callback fired when the selection changes. */
  onValueChange?: (value: string | string[]) => void;
  /** Available options. */
  options: SelectOption[];
  /** Whether multiple selection is allowed. Defaults to `false`. */
  multiple?: boolean;
  /** Input label. */
  label?: string;
  /** Placeholder text when no value is selected. */
  placeholder?: string;
  /** Helper text shown below the trigger. */
  helperText?: string;
  /** Semantic validation variant. Defaults to `"default"`. */
  variant?: SelectVariant;
  /** Size variant. Defaults to `"md"`. */
  size?: SelectSize;
  /** Whether the select is disabled. */
  disabled?: boolean;
  /** Whether a clear button is shown. Defaults to `false`. */
  clearable?: boolean;
  /** Additional style applied to the container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
