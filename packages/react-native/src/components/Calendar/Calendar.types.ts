import type { ViewStyle } from 'react-native';

/** First day of the week: 0 = Sunday … 6 = Saturday. */
export type CalendarWeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** Disabled dates: an array of specific dates, or a predicate function. */
export type CalendarDisabledDates = Date[] | ((date: Date) => boolean);

/** Computed state for a single day cell. */
export interface CalendarDay {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  isDisabled: boolean;
}

/** Props for the {@link Calendar} component. */
export interface CalendarProps {
  /** Currently selected date (ISO 8601 string `YYYY-MM-DD` or Date object). */
  value?: string | Date;
  /** Callback fired when a day is selected, receives the ISO date string. */
  onValueChange?: (value: string) => void;
  /** Earliest selectable date. */
  min?: string | Date;
  /** Latest selectable date. */
  max?: string | Date;
  /** Locale string for month/weekday names. Defaults to `"en-US"`. */
  locale?: string;
  /** First day of the week. Defaults to `0` (Sunday). */
  weekStart?: CalendarWeekStart;
  /** Whether to show days from adjacent months. Defaults to `true`. */
  showOutsideDays?: boolean;
  /** Dates to disable. */
  disabledDates?: CalendarDisabledDates;
  /** Whether the entire calendar is disabled. */
  disabled?: boolean;
  /** Additional style applied to the calendar container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
