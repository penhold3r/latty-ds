import type { CalendarDay, CalendarDisabledDates, CalendarWeekStart } from './Calendar.types';

/**
 * Parses a date value to a Date object at midnight UTC.
 * @param value - ISO string or Date.
 * @returns Date object, or undefined if input is falsy.
 */
export function parseDate(value: string | Date | undefined): Date | undefined {
  if (!value) return undefined;
  if (value instanceof Date) return value;
  const [y, m, d] = value.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/**
 * Formats a Date to an ISO 8601 date string (`YYYY-MM-DD`).
 * @param date - Date to format.
 * @returns ISO date string.
 */
export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Checks whether two dates represent the same calendar day.
 * @param a - First date.
 * @param b - Second date.
 * @returns True if both are the same year, month, and day.
 */
export function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/**
 * Returns localized short weekday names starting from the given week start.
 * @param locale - BCP 47 locale string.
 * @param weekStart - First day of the week (0–6).
 * @returns Array of 7 short weekday labels.
 */
export function getWeekdayNames(locale: string, weekStart: CalendarWeekStart): string[] {
  const formatter = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  const names: string[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(2024, 0, 7 + ((i + weekStart) % 7));
    names.push(formatter.format(d));
  }
  return names;
}

/**
 * Builds the 6-row × 7-column grid of calendar days for a given month.
 * @param year - Display year.
 * @param month - Display month (0-indexed).
 * @param weekStart - First day of the week (0–6).
 * @param selectedDate - Currently selected date, if any.
 * @param today - Today's date.
 * @param minDate - Earliest selectable date.
 * @param maxDate - Latest selectable date.
 * @param disabledDates - Disabled dates array or predicate.
 * @param showOutsideDays - Whether to include adjacent-month days.
 * @returns Flat array of 42 CalendarDay objects (6 weeks × 7 days).
 */
export function buildCalendarGrid(
  year: number,
  month: number,
  weekStart: CalendarWeekStart,
  selectedDate: Date | undefined,
  today: Date,
  minDate: Date | undefined,
  maxDate: Date | undefined,
  disabledDates: CalendarDisabledDates | undefined,
  showOutsideDays: boolean
): CalendarDay[] {
  const firstOfMonth = new Date(year, month, 1);
  const startDay = firstOfMonth.getDay();
  const offset = (startDay - weekStart + 7) % 7;
  const gridStart = new Date(year, month, 1 - offset);

  const days: CalendarDay[] = [];

  for (let i = 0; i < 42; i++) {
    const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
    const isCurrentMonth = date.getMonth() === month && date.getFullYear() === year;
    const isToday = isSameDay(date, today);
    const isSelected = selectedDate ? isSameDay(date, selectedDate) : false;

    let isDisabled = false;
    if (minDate && date < minDate && !isSameDay(date, minDate)) isDisabled = true;
    if (maxDate && date > maxDate && !isSameDay(date, maxDate)) isDisabled = true;
    if (disabledDates) {
      if (typeof disabledDates === 'function') {
        isDisabled = isDisabled || disabledDates(date);
      } else {
        isDisabled = isDisabled || disabledDates.some((d) => isSameDay(d, date));
      }
    }
    if (!isCurrentMonth && !showOutsideDays) isDisabled = true;

    days.push({
      date,
      day: date.getDate(),
      isCurrentMonth,
      isToday,
      isSelected,
      isDisabled: !isCurrentMonth && !showOutsideDays ? true : isDisabled
    });
  }

  return days;
}
