import type { TextStyle, ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { CalendarDay } from './Calendar.types';

/**
 * Creates the calendar root container ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Calendar container style object.
 */
export function createCalendarContainerStyle(theme: LattyTheme): ViewStyle {
  return {
    backgroundColor: theme.semantic.bg.surface,
    borderRadius: theme.border.radius,
    padding: theme.spacing['4'],
    borderWidth: 1,
    borderColor: theme.semantic.border.subtle
  };
}

/**
 * Creates the month header row ViewStyle.
 * @returns Header row style object.
 */
export function createCalendarHeaderStyle(): ViewStyle {
  return {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12
  };
}

/**
 * Creates the month/year title TextStyle.
 * @param theme - Active Latty theme.
 * @returns Month title text style object.
 */
export function createCalendarTitleStyle(theme: LattyTheme): TextStyle {
  return {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.default,
    textAlign: 'center'
  };
}

/**
 * Creates the weekday header row ViewStyle.
 * @returns Weekday row style object.
 */
export function createWeekdayRowStyle(): ViewStyle {
  return {
    flexDirection: 'row',
    marginBottom: 4
  };
}

/**
 * Creates a weekday header label TextStyle.
 * @param theme - Active Latty theme.
 * @returns Weekday label text style object.
 */
export function createWeekdayLabelStyle(theme: LattyTheme): TextStyle {
  return {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '500',
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.muted
  };
}

/**
 * Creates a single week row ViewStyle.
 * @returns Week row style object.
 */
export function createWeekRowStyle(): ViewStyle {
  return {
    flexDirection: 'row'
  };
}

/**
 * Creates a day cell button ViewStyle.
 * @param day - Calendar day state.
 * @param theme - Active Latty theme.
 * @returns Day cell style object.
 */
export function createDayCellStyle(day: CalendarDay, theme: LattyTheme): ViewStyle {
  return {
    flex: 1,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.border.radiusScale.full,
    ...(day.isSelected && { backgroundColor: theme.semantic.interactive.primaryBg }),
    ...(!day.isSelected && day.isToday && { borderWidth: 1, borderColor: theme.semantic.interactive.primaryBg }),
    ...((day.isDisabled || !day.isCurrentMonth) && { opacity: day.isCurrentMonth ? theme.state.disabledOpacity : 0.2 })
  };
}

/**
 * Creates a day cell text TextStyle.
 * @param day - Calendar day state.
 * @param theme - Active Latty theme.
 * @returns Day number text style object.
 */
export function createDayTextStyle(day: CalendarDay, theme: LattyTheme): TextStyle {
  return {
    fontSize: 14,
    fontWeight: day.isToday || day.isSelected ? '600' : '400',
    fontFamily: theme.typography.fontFamily,
    color: day.isSelected ? theme.semantic.text.onPrimary : theme.semantic.text.default
  };
}

/**
 * Creates the "Today" footer button ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Today button style object.
 */
export function createTodayButtonStyle(theme: LattyTheme): ViewStyle {
  return {
    alignSelf: 'center',
    marginTop: 8,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: theme.border.radius
  };
}

/**
 * Creates the "Today" footer button TextStyle.
 * @param theme - Active Latty theme.
 * @returns Today button text style object.
 */
export function createTodayButtonTextStyle(theme: LattyTheme): TextStyle {
  return {
    fontSize: 13,
    fontWeight: '500',
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.interactive.primaryBg
  };
}
