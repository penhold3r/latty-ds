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
});
