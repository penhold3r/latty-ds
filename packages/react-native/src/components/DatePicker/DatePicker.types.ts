import type { ViewStyle } from 'react-native';
import type { CalendarDisabledDates, CalendarWeekStart } from '../Calendar/Calendar.types';

/** Size variant for the date picker input. */
export type DatePickerSize = 'sm' | 'md' | 'lg';

/** Semantic validation variant for the date picker. */
export type DatePickerVariant = 'default' | 'success' | 'warning' | 'error';

/** Props for the {@link DatePicker} component. */
export interface DatePickerProps {
  /** Selected date as an ISO 8601 string (`YYYY-MM-DD`). */
  value?: string;
  /** Callback fired when a date is selected, receives the ISO date string. */
  onValueChange?: (value: string) => void;
  /** Input label. */
  label?: string;
  /** Helper text shown below the input. */
  helperText?: string;
  /** Placeholder text when no date is selected. */
  placeholder?: string;
  /** Semantic validation variant. Defaults to `"default"`. */
  variant?: DatePickerVariant;
  /** Size variant. Defaults to `"md"`. */
  size?: DatePickerSize;
  /** Whether the input is disabled. */
  disabled?: boolean;
  /** Earliest selectable date. */
  min?: string | Date;
  /** Latest selectable date. */
  max?: string | Date;
  /** Locale string for formatting. Defaults to `"en-US"`. */
  locale?: string;
  /** First day of the week in the calendar. Defaults to `0` (Sunday). */
  weekStart?: CalendarWeekStart;
  /** Dates to disable in the calendar. */
  disabledDates?: CalendarDisabledDates;
  /** Additional style applied to the date picker container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
