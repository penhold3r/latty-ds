import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { TabGroup, Tab } from '../Tab';
import { getTabSizeValues, createTabStyle, createTabLabelStyle } from '../Tab.styles';
import { createTheme } from '../../../tokens/theme';

function render(element: React.ReactElement) {
  return renderToStaticMarkup(createElement(LattyProvider, null, element));
}

describe('TabGroup', () => {
  it('renders without crashing', () => {
    const html = render(
      createElement(
        TabGroup,
        { value: 'a' },
        createElement(Tab, { value: 'a', label: 'Tab A' }),
        createElement(Tab, { value: 'b', label: 'Tab B' })
      )
    );
    expect(html).toBeTruthy();
  });

  it('renders tab labels', () => {
    const html = render(
      createElement(
        TabGroup,
        { value: 'a' },
        createElement(Tab, { value: 'a', label: 'First' }),
        createElement(Tab, { value: 'b', label: 'Second' })
      )
    );
    expect(html).toContain('First');
    expect(html).toContain('Second');
  });

  it('sets accessibility role to tablist', () => {
    const html = render(createElement(TabGroup, { value: 'a' }, createElement(Tab, { value: 'a', label: 'Tab' })));
    expect(html).toContain('accessibilityRole="tablist"');
  });
});

describe('Tab', () => {
  it('sets accessibility role to tab', () => {
    const html = render(createElement(TabGroup, { value: 'a' }, createElement(Tab, { value: 'a', label: 'Tab A' })));
    expect(html).toContain('accessibilityRole="tab"');
  });
});

describe('Tab styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it.each(['sm', 'md', 'lg'] as const)('returns size values for %s', (size) => {
    const values = getTabSizeValues(size);
    expect(values.height).toBeGreaterThan(0);
    expect(values.fontSize).toBeGreaterThan(0);
  });

  it('applies different style for active vs inactive tab', () => {
    const active = createTabStyle('md', true, 'default', false, theme);
    const inactive = createTabStyle('md', false, 'default', false, theme);
    expect(active.borderBottomWidth).toBe(2);
    expect(inactive.borderBottomWidth).toBe(0);
  });

  it('applies pill shape for pills appearance', () => {
    const tab = createTabStyle('md', true, 'pills', false, theme);
    expect(tab.borderRadius).toBe(theme.border.radius);
    expect(tab.backgroundColor).toBeTruthy();
  });

  it('uses different label color for active vs inactive', () => {
    const active = createTabLabelStyle('md', true, 'default', theme);
    const inactive = createTabLabelStyle('md', false, 'default', theme);
    expect(active.color).not.toBe(inactive.color);
  });

  it('applies reduced opacity when disabled', () => {
    const tab = createTabStyle('md', false, 'default', true, theme);
    expect(tab.opacity).toBe(0.4);
  });
});
