import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { DatePicker } from '../DatePicker';
import { getDatePickerSizeValues, getDatePickerColors, createDatePickerInputStyle } from '../DatePicker.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown> = {}) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(DatePicker, props as never)));
}

describe('DatePicker', () => {
  it('renders without crashing', () => {
    const html = render();
    expect(html).toBeTruthy();
  });

  it('renders label', () => {
    const html = render({ label: 'Birth date' });
    expect(html).toContain('Birth date');
  });

  it('renders placeholder when no value', () => {
    const html = render({ placeholder: 'Pick a date' });
    expect(html).toContain('Pick a date');
  });

  it('renders formatted value', () => {
    const html = render({ value: '2024-06-15', locale: 'en-US' });
    expect(html).toContain('Jun');
    expect(html).toContain('15');
    expect(html).toContain('2024');
  });

  it('renders helper text', () => {
    const html = render({ helperText: 'Required field' });
    expect(html).toContain('Required field');
  });

  it('renders input as button', () => {
    const html = render();
    expect(html).toContain('accessibilityRole="button"');
  });
});

describe('DatePicker styles', () => {
  const themes = createTheme();
  const theme = themes.light;
  const semantic = theme.semantic;

  it.each(['sm', 'md', 'lg'] as const)('returns size values for %s', (size) => {
    const values = getDatePickerSizeValues(size);
    expect(values.height).toBeGreaterThan(0);
    expect(values.fontSize).toBeGreaterThan(0);
  });

  it('returns default border color for default variant', () => {
    const colors = getDatePickerColors('default', semantic);
    expect(colors.border).toBe(semantic.border.input);
  });

  it.each(['success', 'warning', 'error'] as const)('returns variant border for %s', (variant) => {
    const colors = getDatePickerColors(variant, semantic);
    expect(colors.border).toBeTruthy();
    expect(colors.border).not.toBe(semantic.border.input);
  });

  it('applies disabled opacity', () => {
    const colors = getDatePickerColors('default', semantic);
    const style = createDatePickerInputStyle('md', colors, true, theme);
    expect(style.opacity).toBe(0.4);
  });
});
