import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { __setColorScheme } from '../../../__mocks__/react-native';
import { LattyProvider, useLatty } from '../LattyProvider';

let captured: ReturnType<typeof useLatty> | null = null;

function Probe() {
  captured = useLatty();
  return null;
}

function render(colorScheme?: 'light' | 'dark' | 'system', config?: Parameters<typeof LattyProvider>[0]['config']) {
  captured = null;
  renderToStaticMarkup(createElement(LattyProvider, { colorScheme, config }, createElement(Probe)));
  return captured!;
}

describe('LattyProvider', () => {
  beforeEach(() => {
    __setColorScheme(null);
    captured = null;
  });

  it('provides a theme via useLatty', () => {
    const result = render();
    expect(result.theme).toBeDefined();
    expect(result.theme.semantic).toBeDefined();
    expect(result.theme.colors).toBeDefined();
    expect(result.theme.spacing).toBeDefined();
  });

  it('defaults to light when system scheme is null', () => {
    __setColorScheme(null);
    const result = render();
    expect(result.colorScheme).toBe('light');
  });

  it('follows system scheme when colorScheme is "system"', () => {
    __setColorScheme('dark');
    const result = render('system');
    expect(result.colorScheme).toBe('dark');
  });

  it('uses explicit light scheme ignoring system', () => {
    __setColorScheme('dark');
    const result = render('light');
    expect(result.colorScheme).toBe('light');
  });

  it('uses explicit dark scheme ignoring system', () => {
    __setColorScheme('light');
    const result = render('dark');
    expect(result.colorScheme).toBe('dark');
  });

  it('provides different semantic tokens for light vs dark', () => {
    const light = render('light');
    const dark = render('dark');
    expect(light.theme.semantic.text.default).not.toBe(dark.theme.semantic.text.default);
    expect(light.theme.semantic.bg.default).not.toBe(dark.theme.semantic.bg.default);
  });

  it('shares primitive tokens between light and dark', () => {
    const light = render('light');
    const dark = render('dark');
    expect(light.theme.colors).toEqual(dark.theme.colors);
    expect(light.theme.spacing).toEqual(dark.theme.spacing);
  });
});

describe('useLatty', () => {
  it('throws when used outside LattyProvider', () => {
    expect(() => {
      renderToStaticMarkup(createElement(Probe));
    }).toThrow('useLatty must be used within a <LattyProvider>');
  });
});

describe('LattyProvider with config', () => {
  it('applies custom primary color', () => {
    const defaultResult = render('light');
    const customResult = render('light', { colors: { primary: '#4F46E5' } });
    expect(customResult.theme.semantic.text.primary).not.toBe(defaultResult.theme.semantic.text.primary);
  });

  it('preserves non-overridden semantic tokens', () => {
    const defaultResult = render('light');
    const customResult = render('light', { colors: { primary: '#4F46E5' } });
    expect(customResult.theme.semantic.text.error).toBe(defaultResult.theme.semantic.text.error);
  });

  it('produces valid theme structure with config', () => {
    const result = render('light', { colors: { primary: '#4F46E5' } });
    expect(result.theme.colors).toBeDefined();
    expect(result.theme.spacing).toBeDefined();
    expect(result.theme.border.radiusScale).toBeDefined();
    expect(result.theme.typography.scale).toBeDefined();
    expect(result.theme.layout).toBeDefined();
    expect(result.theme.state).toBeDefined();
    expect(result.theme.ease).toBeDefined();
  });
});
