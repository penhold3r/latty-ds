import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Textfield } from '../Textfield';
import {
  getTextfieldColors,
  getTextfieldSizeValues,
  createInputRowStyle,
  createHelperTextStyle
} from '../Textfield.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown> = {}) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Textfield, props as never)));
}

describe('Textfield', () => {
  it('renders without crashing', () => {
    const html = render();
    expect(html).toBeTruthy();
  });

  it('renders with a label', () => {
    const html = render({ label: 'Email' });
    expect(html).toContain('Email');
  });

  it('renders with helper text', () => {
    const html = render({ helperText: 'Enter your email address' });
    expect(html).toContain('Enter your email address');
  });

  it('renders both label and helper text', () => {
    const html = render({ label: 'Password', helperText: 'At least 8 characters' });
    expect(html).toContain('Password');
    expect(html).toContain('At least 8 characters');
  });

  it('renders clear button when clearable and has value', () => {
    const withValue = render({ clearable: true, value: 'hello' });
    const withoutValue = render({ clearable: true, value: '' });
    expect(withValue).toContain('accessibilityLabel="Clear"');
    expect(withoutValue).not.toContain('accessibilityLabel="Clear"');
  });

  it('does not render clear button when disabled', () => {
    const html = render({ clearable: true, value: 'hello', disabled: true });
    expect(html).not.toContain('accessibilityLabel="Clear"');
  });
});

describe('Textfield styles', () => {
  const themes = createTheme();
  const semantic = themes.light.semantic;

  it.each(['default', 'success', 'warning', 'error'] as const)('resolves colors for %s variant', (variant) => {
    const colors = getTextfieldColors(variant, semantic);
    expect(colors.border).toBeTruthy();
    expect(colors.borderFocused).toBeTruthy();
    expect(colors.text).toBeTruthy();
    expect(colors.placeholder).toBeTruthy();
  });

  it.each(['sm', 'md', 'lg'] as const)('returns size values for %s', (size) => {
    const values = getTextfieldSizeValues(size);
    expect(values.height).toBeGreaterThan(0);
    expect(values.fontSize).toBeGreaterThan(0);
    expect(values.iconSize).toBeGreaterThan(0);
  });

  it('uses different border width for focused vs unfocused', () => {
    const colors = getTextfieldColors('default', semantic);
    const theme = themes.light;
    const focused = createInputRowStyle(colors, 'md', true, false, theme);
    const unfocused = createInputRowStyle(colors, 'md', false, false, theme);
    expect(focused.borderWidth).toBe(2);
    expect(unfocused.borderWidth).toBe(1);
  });

  it('uses different border color for focused vs unfocused', () => {
    const colors = getTextfieldColors('default', semantic);
    const theme = themes.light;
    const focused = createInputRowStyle(colors, 'md', true, false, theme);
    const unfocused = createInputRowStyle(colors, 'md', false, false, theme);
    expect(focused.borderColor).not.toBe(unfocused.borderColor);
  });

  it('applies reduced opacity when disabled', () => {
    const colors = getTextfieldColors('default', semantic);
    const theme = themes.light;
    const disabled = createInputRowStyle(colors, 'md', false, true, theme);
    expect(disabled.opacity).toBe(0.4);
  });

  it('uses variant-specific helper text color for error', () => {
    const defaultColors = getTextfieldColors('default', semantic);
    const errorColors = getTextfieldColors('error', semantic);
    const theme = themes.light;
    const defaultHelper = createHelperTextStyle(defaultColors, 'md', theme);
    const errorHelper = createHelperTextStyle(errorColors, 'md', theme);
    expect(defaultHelper.color).not.toBe(errorHelper.color);
  });
});
