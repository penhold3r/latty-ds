import type { ViewStyle } from 'react-native';

/** Size variant for the combobox trigger. */
export type ComboboxSize = 'sm' | 'md' | 'lg';

/** Semantic validation variant. */
export type ComboboxVariant = 'default' | 'success' | 'warning' | 'error';

/** A single option in the combobox list. */
export interface ComboboxOption {
  /** Unique value identifier. */
  value: string;
  /** Display label. */
  label: string;
  /** Whether the option is disabled. */
  disabled?: boolean;
  /** Secondary description shown below the label. */
  description?: string;
  /** Icon name shown before the label. */
  icon?: string;
  /** Group heading for grouped options. */
  group?: string;
}

/** Props for the {@link Combobox} component. */
export interface ComboboxProps {
  /** Selected value (string for single, string array for multiple). */
  value?: string | string[];
  /** Callback fired when the selection changes. */
  onValueChange?: (value: string | string[]) => void;
  /** Available options. */
  options: ComboboxOption[];
  /** Whether multiple selection is allowed. Defaults to `false`. */
  multiple?: boolean;
  /** Whether new values can be created from the search text. Defaults to `false`. */
  creatable?: boolean;
  /** Input label. */
  label?: string;
  /** Placeholder text for the search input. */
  placeholder?: string;
  /** Helper text shown below the trigger. */
  helperText?: string;
  /** Semantic validation variant. Defaults to `"default"`. */
  variant?: ComboboxVariant;
  /** Size variant. Defaults to `"md"`. */
  size?: ComboboxSize;
  /** Whether the combobox is disabled. */
  disabled?: boolean;
  /** Whether a clear button is shown. Defaults to `false`. */
  clearable?: boolean;
  /** Additional style applied to the container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
