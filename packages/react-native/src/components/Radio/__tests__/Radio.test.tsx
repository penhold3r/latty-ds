import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Radio, RadioGroup } from '../Radio';
import { getRadioColors, createOuterRingStyle, createDotStyle, getRadioSizeValues } from '../Radio.styles';
import { createTheme } from '../../../tokens/theme';

function render(element: React.ReactElement) {
  return renderToStaticMarkup(createElement(LattyProvider, null, element));
}

describe('Radio', () => {
  it('renders without crashing', () => {
    const html = render(createElement(Radio, { value: 'a' }));
    expect(html).toBeTruthy();
  });

  it('renders with a label', () => {
    const html = render(createElement(Radio, { value: 'a', label: 'Option A' }));
    expect(html).toContain('Option A');
  });

  it('sets accessibility role to radio', () => {
    const html = render(createElement(Radio, { value: 'a' }));
    expect(html).toContain('accessibilityRole="radio"');
  });
});

describe('RadioGroup', () => {
  it('renders children inside a radiogroup', () => {
    const html = render(
      createElement(
        RadioGroup,
        { value: 'a', label: 'Pick' },
        createElement(Radio, { value: 'a', label: 'A' }),
        createElement(Radio, { value: 'b', label: 'B' })
      )
    );
    expect(html).toContain('accessibilityRole="radiogroup"');
    expect(html).toContain('A');
    expect(html).toContain('B');
  });

  it('sets accessible label on the group', () => {
    const html = render(
      createElement(
        RadioGroup,
        { value: 'a', label: 'Color choice' },
        createElement(Radio, { value: 'red', label: 'Red' })
      )
    );
    expect(html).toContain('accessibilityLabel="Color choice"');
  });
});

describe('Radio styles', () => {
  const themes = createTheme();
  const semantic = themes.light.semantic;

  it.each(['primary', 'secondary', 'success', 'error', 'info'] as const)(
    'resolves colors for %s variant',
    (variant) => {
      const colors = getRadioColors(variant, semantic);
      expect(colors.ring).toBeTruthy();
      expect(colors.dot).toBeTruthy();
      expect(colors.ringUnchecked).toBeTruthy();
    }
  );

  it.each(['sm', 'md', 'lg'] as const)('returns size values for %s', (size) => {
    const values = getRadioSizeValues(size);
    expect(values.outer).toBeGreaterThan(0);
    expect(values.dot).toBeLessThan(values.outer);
  });

  it('creates different ring styles for checked vs unchecked', () => {
    const colors = getRadioColors('primary', semantic);
    const checked = createOuterRingStyle(colors, 'md', true, false);
    const unchecked = createOuterRingStyle(colors, 'md', false, false);
    expect(checked.borderColor).not.toBe(unchecked.borderColor);
  });

  it('applies reduced opacity when disabled', () => {
    const colors = getRadioColors('primary', semantic);
    const disabled = createOuterRingStyle(colors, 'md', false, true);
    expect(disabled.opacity).toBe(0.6);
  });

  it('creates a circular dot style', () => {
    const colors = getRadioColors('primary', semantic);
    const dot = createDotStyle(colors, 'md');
    expect(dot.borderRadius).toBe((dot.width as number) / 2);
  });
});
