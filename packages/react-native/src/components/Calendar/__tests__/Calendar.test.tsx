import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Calendar } from '../Calendar';
import { buildCalendarGrid, getWeekdayNames, parseDate, toISODate, isSameDay } from '../calendar-utils';
import { createDayCellStyle, createDayTextStyle, createCalendarContainerStyle } from '../Calendar.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown> = {}) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Calendar, props as never)));
}

describe('calendar-utils', () => {
  describe('parseDate', () => {
    it('parses ISO string', () => {
      const d = parseDate('2024-03-15')!;
      expect(d.getFullYear()).toBe(2024);
      expect(d.getMonth()).toBe(2);
      expect(d.getDate()).toBe(15);
    });

    it('passes through Date objects', () => {
      const src = new Date(2024, 5, 10);
      expect(parseDate(src)).toBe(src);
    });

    it('returns undefined for falsy input', () => {
      expect(parseDate(undefined)).toBeUndefined();
      expect(parseDate('')).toBeUndefined();
    });
  });

  describe('toISODate', () => {
    it('formats date as YYYY-MM-DD', () => {
      expect(toISODate(new Date(2024, 0, 5))).toBe('2024-01-05');
      expect(toISODate(new Date(2024, 11, 25))).toBe('2024-12-25');
    });
  });

  describe('isSameDay', () => {
    it('returns true for the same day', () => {
      expect(isSameDay(new Date(2024, 5, 10), new Date(2024, 5, 10))).toBe(true);
    });

    it('returns false for different days', () => {
      expect(isSameDay(new Date(2024, 5, 10), new Date(2024, 5, 11))).toBe(false);
    });
  });

  describe('getWeekdayNames', () => {
    it('returns 7 names starting from Sunday', () => {
      const names = getWeekdayNames('en-US', 0);
      expect(names).toHaveLength(7);
      expect(names[0]).toBe('Sun');
    });

    it('returns 7 names starting from Monday', () => {
      const names = getWeekdayNames('en-US', 1);
      expect(names[0]).toBe('Mon');
    });
  });

  describe('buildCalendarGrid', () => {
    const today = new Date(2024, 5, 15);

    it('returns 42 days (6 weeks)', () => {
      const grid = buildCalendarGrid(2024, 5, 0, undefined, today, undefined, undefined, undefined, true);
      expect(grid).toHaveLength(42);
    });

    it('marks today correctly', () => {
      const grid = buildCalendarGrid(2024, 5, 0, undefined, today, undefined, undefined, undefined, true);
      const todayCell = grid.find((d) => d.isToday);
      expect(todayCell).toBeDefined();
      expect(todayCell!.day).toBe(15);
    });

    it('marks selected date', () => {
      const selected = new Date(2024, 5, 20);
      const grid = buildCalendarGrid(2024, 5, 0, selected, today, undefined, undefined, undefined, true);
      const selectedCell = grid.find((d) => d.isSelected);
      expect(selectedCell).toBeDefined();
      expect(selectedCell!.day).toBe(20);
    });

    it('disables dates before min', () => {
      const minD = new Date(2024, 5, 10);
      const grid = buildCalendarGrid(2024, 5, 0, undefined, today, minD, undefined, undefined, true);
      const beforeMin = grid.filter((d) => d.isCurrentMonth && d.day < 10);
      beforeMin.forEach((d) => expect(d.isDisabled).toBe(true));
    });

    it('disables dates after max', () => {
      const maxD = new Date(2024, 5, 20);
      const grid = buildCalendarGrid(2024, 5, 0, undefined, today, undefined, maxD, undefined, true);
      const afterMax = grid.filter((d) => d.isCurrentMonth && d.day > 20);
      afterMax.forEach((d) => expect(d.isDisabled).toBe(true));
    });

    it('disables specific dates from array', () => {
      const disabled = [new Date(2024, 5, 12)];
      const grid = buildCalendarGrid(2024, 5, 0, undefined, today, undefined, undefined, disabled, true);
      const cell = grid.find((d) => d.isCurrentMonth && d.day === 12);
      expect(cell!.isDisabled).toBe(true);
    });

    it('disables dates via predicate', () => {
      const isWeekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6;
      const grid = buildCalendarGrid(2024, 5, 0, undefined, today, undefined, undefined, isWeekend, true);
      const weekendDays = grid.filter((d) => d.isCurrentMonth && (d.date.getDay() === 0 || d.date.getDay() === 6));
      weekendDays.forEach((d) => expect(d.isDisabled).toBe(true));
    });
  });
});

describe('Calendar component', () => {
  it('renders without crashing', () => {
    const html = render();
    expect(html).toBeTruthy();
  });

  it('renders month title', () => {
    const html = render({ value: '2024-06-15' });
    expect(html).toContain('June');
    expect(html).toContain('2024');
  });

  it('renders weekday headers', () => {
    const html = render({ locale: 'en-US' });
    expect(html).toContain('Sun');
    expect(html).toContain('Mon');
  });

  it('renders day numbers', () => {
    const html = render({ value: '2024-06-15' });
    expect(html).toContain('>15<');
    expect(html).toContain('>1<');
  });

  it('renders Today button', () => {
    const html = render();
    expect(html).toContain('Today');
  });

  it('renders navigation buttons', () => {
    const html = render();
    expect(html).toContain('accessibilityLabel="Previous month"');
    expect(html).toContain('accessibilityLabel="Next month"');
  });
});

describe('Calendar styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it('applies primary bg for selected day', () => {
    const day = { date: new Date(), day: 1, isCurrentMonth: true, isToday: false, isSelected: true, isDisabled: false };
    const style = createDayCellStyle(day, theme);
    expect(style.backgroundColor).toBe(theme.semantic.interactive.primaryBg);
  });

  it('applies border for today', () => {
    const day = { date: new Date(), day: 1, isCurrentMonth: true, isToday: true, isSelected: false, isDisabled: false };
    const style = createDayCellStyle(day, theme);
    expect(style.borderWidth).toBe(1);
    expect(style.borderColor).toBe(theme.semantic.interactive.primaryBg);
  });

  it('uses onPrimary text for selected day', () => {
    const day = { date: new Date(), day: 1, isCurrentMonth: true, isToday: false, isSelected: true, isDisabled: false };
    const style = createDayTextStyle(day, theme);
    expect(style.color).toBe(theme.semantic.text.onPrimary);
  });

  it('applies surface background to container', () => {
    const container = createCalendarContainerStyle(theme);
    expect(container.backgroundColor).toBe(theme.semantic.bg.surface);
  });
});
