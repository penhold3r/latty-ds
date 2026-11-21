import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Switch } from '../Switch';
import { getSwitchColors, createTrackStyle, createThumbStyle, getSwitchSizeValues } from '../Switch.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown> = {}) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Switch, props as never)));
}

describe('Switch', () => {
  it('renders without crashing', () => {
    const html = render();
    expect(html).toBeTruthy();
  });

  it('renders with a label', () => {
    const html = render({ label: 'Dark mode' });
    expect(html).toContain('Dark mode');
  });

  it('renders with label on the left when labelPosition is "left"', () => {
    const html = render({ label: 'Enabled', labelPosition: 'left' });
    expect(html).toContain('Enabled');
  });

  it('sets accessibility role to switch', () => {
    const html = render();
    expect(html).toContain('accessibilityRole="switch"');
  });
});

describe('Switch styles', () => {
  const themes = createTheme();
  const semantic = themes.light.semantic;

  it.each(['primary', 'secondary', 'success', 'error', 'info'] as const)(
    'resolves colors for %s variant',
    (variant) => {
      const colors = getSwitchColors(variant, semantic);
      expect(colors.track).toBeTruthy();
      expect(colors.trackUnchecked).toBeTruthy();
      expect(colors.thumb).toBe('#FFFFFF');
    }
  );

  it.each(['sm', 'md', 'lg'] as const)('returns size values for %s', (size) => {
    const values = getSwitchSizeValues(size);
    expect(values.trackWidth).toBeGreaterThan(0);
    expect(values.thumbSize).toBeLessThan(values.trackHeight);
  });

  it('creates different track styles for checked vs unchecked', () => {
    const colors = getSwitchColors('primary', semantic);
    const checked = createTrackStyle(colors, 'md', true, false);
    const unchecked = createTrackStyle(colors, 'md', false, false);
    expect(checked.backgroundColor).not.toBe(unchecked.backgroundColor);
  });

  it('applies reduced opacity when disabled', () => {
    const colors = getSwitchColors('primary', semantic);
    const disabled = createTrackStyle(colors, 'md', false, true);
    expect(disabled.opacity).toBe(0.4);
  });

  it('positions thumb correctly for checked vs unchecked', () => {
    const colors = getSwitchColors('primary', semantic);
    const checkedThumb = createThumbStyle(colors, 'md', true);
    const uncheckedThumb = createThumbStyle(colors, 'md', false);
    expect(checkedThumb.marginLeft).toBeGreaterThan(uncheckedThumb.marginLeft as number);
  });
});
