import { createTheme } from '../theme';

describe('createTheme', () => {
  const { light, dark } = createTheme();

  it('returns light and dark themes', () => {
    expect(light).toBeDefined();
    expect(dark).toBeDefined();
  });

  it('shares primitive tokens between themes', () => {
    expect(light.colors).toBe(dark.colors);
    expect(light.spacing).toBe(dark.spacing);
    expect(light.border).toBe(dark.border);
    expect(light.typography).toBe(dark.typography);
    expect(light.duration).toBe(dark.duration);
    expect(light.elevation).toBe(dark.elevation);
  });

  it('has different semantic tokens per scheme', () => {
    expect(light.semantic).not.toBe(dark.semantic);
    expect(light.semantic.text.default).not.toBe(dark.semantic.text.default);
  });

  it('contains all expected top-level keys', () => {
    for (const theme of [light, dark]) {
      expect(theme).toHaveProperty('colors');
      expect(theme).toHaveProperty('spacing');
      expect(theme).toHaveProperty('border');
      expect(theme).toHaveProperty('typography');
      expect(theme).toHaveProperty('duration');
      expect(theme).toHaveProperty('elevation');
      expect(theme).toHaveProperty('semantic');
    }
  });

  it('has elevation levels 0-5', () => {
    for (let i = 0; i <= 5; i++) {
      expect(light.elevation[i]).toBeDefined();
      expect(light.elevation[i]).toHaveProperty('shadowColor');
      expect(light.elevation[i]).toHaveProperty('elevation', i);
    }
  });

  it('has easing functions', () => {
    expect(typeof light.ease.standard).toBe('function');
    expect(typeof light.ease.emphasized).toBe('function');
  });

  it('has radius scale derived from base radius', () => {
    expect(light.border.radiusScale.md).toBe(light.border.radius);
    expect(light.border.radiusScale.xs).toBeLessThan(light.border.radiusScale.sm);
    expect(light.border.radiusScale.full).toBe(999);
  });

  it('has typography scale with standard variants', () => {
    expect(light.typography.scale.body.fontSize).toBe(16);
    expect(light.typography.scale.h1.fontWeight).toBe('600');
    expect(light.typography.scale.caption.fontSize).toBe(12);
  });

  it('has layout tokens', () => {
    expect(light.layout.screenPadding).toBe(16);
    expect(light.layout.cardPadding).toBe(16);
    expect(light.layout.sectionGap).toBe(24);
    expect(light.layout.minTouchTarget).toBeGreaterThanOrEqual(44);
  });

  it('has state tokens that differ by scheme', () => {
    expect(light.state.disabledOpacity).toBe(0.4);
    expect(light.state.pressedOpacity).toBe(0.8);
    expect(light.state.scrimOpacity).not.toBe(dark.state.scrimOpacity);
  });
});

describe('createTheme with custom config', () => {
  const custom = createTheme({ colors: { primary: '#4F46E5' } });

  it('generates different primary colors than default', () => {
    const defaultTheme = createTheme();
    expect(custom.light.semantic.text.primary).not.toBe(defaultTheme.light.semantic.text.primary);
  });

  it('preserves non-overridden colors', () => {
    const defaultTheme = createTheme();
    expect(custom.light.semantic.text.error).toBe(defaultTheme.light.semantic.text.error);
  });

  it('shares primitives between light and dark', () => {
    expect(custom.light.colors).toBe(custom.dark.colors);
    expect(custom.light.spacing).toBe(custom.dark.spacing);
  });

  it('produces valid hex colors in semantic tokens', () => {
    const hexPattern = /^#[0-9a-fA-F]{6}$/;
    expect(custom.light.semantic.text.primary).toMatch(hexPattern);
    expect(custom.light.semantic.interactive.primaryBg).toMatch(hexPattern);
  });
});
