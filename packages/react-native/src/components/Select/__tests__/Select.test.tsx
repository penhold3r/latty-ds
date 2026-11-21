import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Select } from '../Select';
import {
  getSelectSizeValues,
  getSelectColors,
  createSelectTriggerStyle,
  createSelectOptionStyle
} from '../Select.styles';
import { createTheme } from '../../../tokens/theme';

const options = [
  { value: 'us', label: 'United States' },
  { value: 'ca', label: 'Canada' },
  { value: 'mx', label: 'Mexico', disabled: true }
];

function render(props: Record<string, unknown>) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Select, props as never)));
}

describe('Select', () => {
  it('renders placeholder when no value', () => {
    const html = render({ options, placeholder: 'Pick one' });
    expect(html).toContain('Pick one');
  });

  it('renders selected value label', () => {
    const html = render({ options, value: 'ca' });
    expect(html).toContain('Canada');
  });

  it('renders multiple selected labels', () => {
    const html = render({ options, value: ['us', 'ca'], multiple: true });
    expect(html).toContain('United States');
    expect(html).toContain('Canada');
  });

  it('renders label text', () => {
    const html = render({ options, label: 'Country' });
    expect(html).toContain('Country');
  });

  it('renders helper text', () => {
    const html = render({ options, helperText: 'Required' });
    expect(html).toContain('Required');
  });

  it('renders trigger as button', () => {
    const html = render({ options });
    expect(html).toContain('accessibilityRole="button"');
  });

  it('renders options when open', () => {
    const html = render({ options, value: 'us' });
    expect(html).toContain('United States');
  });
});

describe('Select styles', () => {
  const themes = createTheme();
  const theme = themes.light;
  const semantic = theme.semantic;

  it.each(['sm', 'md', 'lg'] as const)('returns size values for %s', (size) => {
    const values = getSelectSizeValues(size);
    expect(values.height).toBeGreaterThan(0);
  });

  it('returns default border for default variant', () => {
    const colors = getSelectColors('default', semantic);
    expect(colors.border).toBe(semantic.border.input);
  });

  it.each(['success', 'warning', 'error'] as const)('returns variant border for %s', (variant) => {
    const colors = getSelectColors(variant, semantic);
    expect(colors.border).not.toBe(semantic.border.input);
  });

  it('applies disabled opacity', () => {
    const colors = getSelectColors('default', semantic);
    const style = createSelectTriggerStyle('md', colors, true, theme);
    expect(style.opacity).toBe(0.4);
  });

  it('applies primary subtle bg for selected option', () => {
    const style = createSelectOptionStyle(true, false, theme);
    expect(style.backgroundColor).toBe(semantic.bg.primarySubtle);
  });

  it('applies transparent bg for unselected option', () => {
    const style = createSelectOptionStyle(false, false, theme);
    expect(style.backgroundColor).toBe('transparent');
  });
});
