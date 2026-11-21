import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Combobox } from '../Combobox';
import {
  getComboboxSizeValues,
  getComboboxColors,
  createComboboxTriggerStyle,
  createComboboxSearchStyle,
  createComboboxNoResultsStyle,
  createComboboxCreateStyle
} from '../Combobox.styles';
import { createTheme } from '../../../tokens/theme';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular', disabled: true },
  { value: 'svelte', label: 'Svelte', description: 'Compiler-based' }
];

function render(props: Record<string, unknown>) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Combobox, props as never)));
}

describe('Combobox', () => {
  it('renders placeholder when no value', () => {
    const html = render({ options, placeholder: 'Search frameworks' });
    expect(html).toContain('Search frameworks');
  });

  it('renders selected value label', () => {
    const html = render({ options, value: 'vue' });
    expect(html).toContain('Vue');
  });

  it('renders multiple selected labels', () => {
    const html = render({ options, value: ['react', 'svelte'], multiple: true });
    expect(html).toContain('React');
    expect(html).toContain('Svelte');
  });

  it('renders label text', () => {
    const html = render({ options, label: 'Framework' });
    expect(html).toContain('Framework');
  });

  it('renders helper text', () => {
    const html = render({ options, helperText: 'Pick your stack' });
    expect(html).toContain('Pick your stack');
  });

  it('renders trigger as button', () => {
    const html = render({ options });
    expect(html).toContain('accessibilityRole="button"');
  });

  it('renders search input in modal', () => {
    const html = render({ options });
    expect(html).toContain('accessibilityLabel="Search options"');
  });

  it('renders option descriptions', () => {
    const html = render({ options, value: 'svelte' });
    expect(html).toContain('Compiler-based');
  });

  it('renders grouped options', () => {
    const grouped = [
      { value: 'a', label: 'Alpha', group: 'Greek' },
      { value: 'b', label: 'Beta', group: 'Greek' },
      { value: '1', label: 'One', group: 'Numbers' }
    ];
    const html = render({ options: grouped });
    expect(html).toContain('Greek');
    expect(html).toContain('Numbers');
  });
});

describe('Combobox styles', () => {
  const themes = createTheme();
  const theme = themes.light;
  const semantic = theme.semantic;

  it.each(['sm', 'md', 'lg'] as const)('returns size values for %s', (size) => {
    const values = getComboboxSizeValues(size);
    expect(values.height).toBeGreaterThan(0);
  });

  it('returns default border for default variant', () => {
    const colors = getComboboxColors('default', semantic);
    expect(colors.border).toBe(semantic.border.input);
  });

  it.each(['success', 'warning', 'error'] as const)('returns variant border for %s', (variant) => {
    const colors = getComboboxColors(variant, semantic);
    expect(colors.border).not.toBe(semantic.border.input);
  });

  it('applies disabled opacity', () => {
    const colors = getComboboxColors('default', semantic);
    const style = createComboboxTriggerStyle('md', colors, true, theme);
    expect(style.opacity).toBe(0.4);
  });

  it('creates search input style with bottom border', () => {
    const style = createComboboxSearchStyle(theme);
    expect(style.borderBottomWidth).toBe(1);
  });

  it('creates no results style with center alignment', () => {
    const style = createComboboxNoResultsStyle(theme);
    expect(style.textAlign).toBe('center');
  });

  it('creates create style with primary color', () => {
    const style = createComboboxCreateStyle(theme);
    expect(style.color).toBe(semantic.interactive.primaryBg);
  });
});
