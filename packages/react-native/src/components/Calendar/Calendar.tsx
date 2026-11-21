import { useCallback, useMemo, useState } from 'react';
import { Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import { buildCalendarGrid, getWeekdayNames, parseDate, toISODate } from './calendar-utils';
import {
  createCalendarContainerStyle,
  createCalendarHeaderStyle,
  createCalendarTitleStyle,
  createWeekdayRowStyle,
  createWeekdayLabelStyle,
  createWeekRowStyle,
  createDayCellStyle,
  createDayTextStyle,
  createTodayButtonStyle,
  createTodayButtonTextStyle
} from './Calendar.styles';
import type { CalendarProps } from './Calendar.types';

/**
 * Renders a full month calendar grid with day selection, navigation,
 * locale-aware weekday headers, and disabled date support.
 * @param props - Calendar configuration.
 * @returns Styled calendar element.
 */
export function Calendar({
  value,
  onValueChange,
  min,
  max,
  locale = 'en-US',
  weekStart = 0,
  showOutsideDays = true,
  disabledDates,
  disabled = false,
  style,
  testID
}: CalendarProps) {
  const { theme } = useLatty();

  const selectedDate = useMemo(() => parseDate(value), [value]);
  const minDate = useMemo(() => parseDate(min), [min]);
  const maxDate = useMemo(() => parseDate(max), [max]);

  const today = useMemo(() => new Date(), []);
  const initialYear = selectedDate?.getFullYear() ?? today.getFullYear();
  const initialMonth = selectedDate?.getMonth() ?? today.getMonth();

  const [viewYear, setViewYear] = useState(initialYear);
  const [viewMonth, setViewMonth] = useState(initialMonth);

  const weekdays = useMemo(() => getWeekdayNames(locale, weekStart), [locale, weekStart]);
  const grid = useMemo(
    () =>
      buildCalendarGrid(
        viewYear,
        viewMonth,
        weekStart,
        selectedDate,
        today,
        minDate,
        maxDate,
        disabledDates,
        showOutsideDays
      ),
    [viewYear, viewMonth, weekStart, selectedDate, today, minDate, maxDate, disabledDates, showOutsideDays]
  );

  const monthTitle = useMemo(() => {
    const d = new Date(viewYear, viewMonth, 1);
    return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(d);
  }, [viewYear, viewMonth, locale]);

  const goPrevMonth = useCallback(() => {
    setViewMonth((m) => {
      if (m === 0) {
        setViewYear((y) => y - 1);
        return 11;
      }
      return m - 1;
    });
  }, []);

  const goNextMonth = useCallback(() => {
    setViewMonth((m) => {
      if (m === 11) {
        setViewYear((y) => y + 1);
        return 0;
      }
      return m + 1;
    });
  }, []);

  const goToday = useCallback(() => {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
  }, [today]);

  const handleDayPress = useCallback(
    (date: Date) => {
      if (!disabled) onValueChange?.(toISODate(date));
    },
    [disabled, onValueChange]
  );

  const containerStyle = useMemo(() => createCalendarContainerStyle(theme), [theme]);
  const headerStyle = useMemo(() => createCalendarHeaderStyle(), []);
  const titleStyle = useMemo(() => createCalendarTitleStyle(theme), [theme]);
  const weekdayRowStyle = useMemo(() => createWeekdayRowStyle(), []);
  const weekdayLabelStyle = useMemo(() => createWeekdayLabelStyle(theme), [theme]);
  const weekRowStyle = useMemo(() => createWeekRowStyle(), []);
  const todayBtnStyle = useMemo(() => createTodayButtonStyle(theme), [theme]);
  const todayBtnTextStyle = useMemo(() => createTodayButtonTextStyle(theme), [theme]);

  const weeks: (typeof grid)[] = [];
  for (let i = 0; i < grid.length; i += 7) {
    weeks.push(grid.slice(i, i + 7));
  }

  return (
    <View style={[containerStyle, style]} testID={testID}>
      <View style={headerStyle}>
        <Pressable
          onPress={goPrevMonth}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityLabel="Previous month"
        >
          <LattyIcon name="nav-arrow-left" size={20} color={theme.semantic.text.default} />
        </Pressable>
        <Text style={titleStyle}>{monthTitle}</Text>
        <Pressable onPress={goNextMonth} disabled={disabled} accessibilityRole="button" accessibilityLabel="Next month">
          <LattyIcon name="nav-arrow-right" size={20} color={theme.semantic.text.default} />
        </Pressable>
      </View>

      <View style={weekdayRowStyle}>
        {weekdays.map((wd) => (
          <Text key={wd} style={weekdayLabelStyle}>
            {wd}
          </Text>
        ))}
      </View>

      {weeks.map((week, wi) => (
        <View key={wi} style={weekRowStyle}>
          {week.map((day) => {
            const hide = !day.isCurrentMonth && !showOutsideDays;
            const cellStyle = createDayCellStyle(day, theme);
            const textStyle = createDayTextStyle(day, theme);

            return (
              <Pressable
                key={day.date.toISOString()}
                style={cellStyle}
                disabled={disabled || day.isDisabled || hide}
                onPress={() => handleDayPress(day.date)}
                accessibilityRole="button"
                accessibilityLabel={day.date.toLocaleDateString(locale)}
                accessibilityState={{ selected: day.isSelected, disabled: day.isDisabled }}
              >
                {!hide && <Text style={textStyle}>{day.day}</Text>}
              </Pressable>
            );
          })}
        </View>
      ))}

      <Pressable style={todayBtnStyle} onPress={goToday} disabled={disabled} accessibilityRole="button">
        <Text style={todayBtnTextStyle}>Today</Text>
      </Pressable>
    </View>
  );
}
