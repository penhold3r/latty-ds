import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
vi.mock('react-native', async () => {
  const actual = await vi.importActual<Record<string, unknown>>('react-native');
  return {
    ...actual,
    PanResponder: { create: () => ({ panHandlers: {} }) }
  };
});

import { LattyProvider } from '../../../provider/LattyProvider';
import { Slider } from '../Slider';
import { getSliderSizeValues, createSliderFillStyle, createSliderThumbStyle } from '../Slider.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown> = {}) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Slider, props as never)));
}

describe('Slider', () => {
  it('renders without crashing', () => {
    const html = render({ value: 50 });
    expect(html).toBeTruthy();
  });

  it('sets accessibility role to adjustable', () => {
    const html = render({ value: 50 });
    expect(html).toContain('accessibilityRole="adjustable"');
  });

  it('renders accessible label', () => {
    const html = render({ value: 50, label: 'Volume' });
    expect(html).toContain('accessibilityLabel="Volume"');
  });
});

describe('Slider styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it.each(['sm', 'md', 'lg'] as const)('returns size values for %s', (size) => {
    const values = getSliderSizeValues(size);
    expect(values.trackHeight).toBeGreaterThan(0);
    expect(values.thumbSize).toBeGreaterThan(0);
  });

  it('uses primary color for fill', () => {
    const fill = createSliderFillStyle(50, 'md', theme);
    expect(fill.backgroundColor).toBe(theme.semantic.interactive.primaryBg);
    expect(fill.width).toBe('50%');
  });

  it('applies disabled opacity to thumb', () => {
    const thumb = createSliderThumbStyle(50, 'md', true, theme);
    expect(thumb.opacity).toBe(theme.state.disabledOpacity);
  });

  it('positions thumb at percentage', () => {
    const thumb = createSliderThumbStyle(75, 'md', false, theme);
    expect(thumb.left).toBe('75%');
  });

  it('uses primary color for thumb', () => {
    const thumb = createSliderThumbStyle(50, 'md', false, theme);
    expect(thumb.backgroundColor).toBe(theme.semantic.interactive.primaryBg);
  });
});
