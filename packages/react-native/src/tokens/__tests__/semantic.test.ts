import { resolveSemanticTokens } from '../semantic';

describe('resolveSemanticTokens', () => {
  const { light, dark } = resolveSemanticTokens();

  it('resolves light text tokens to hex values', () => {
    expect(light.text.default).toMatch(/^#[0-9a-f]{6}$/i);
    expect(light.text.subtle).toMatch(/^#[0-9a-f]{6}$/i);
    expect(light.text.disabled).toMatch(/^#[0-9a-f]{6}$/i);
    expect(light.text.primary).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it('resolves dark text tokens to hex values', () => {
    expect(dark.text.default).toMatch(/^#[0-9a-f]{6}$/i);
    expect(dark.text.subtle).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it('resolves light bg tokens', () => {
    expect(light.bg.default).toMatch(/^#[0-9a-f]{6}$/i);
    expect(light.bg.primary).toMatch(/^#[0-9a-f]{6}$/i);
    expect(light.bg.surface).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it('resolves light border tokens', () => {
    expect(light.border.default).toMatch(/^#[0-9a-f]{6}$/i);
    expect(light.border.input).toMatch(/^#[0-9a-f]{6}$/i);
    expect(light.border.focus).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it('resolves light interactive tokens', () => {
    expect(light.interactive.primaryBg).toMatch(/^#[0-9a-f]{6}$/i);
    expect(light.interactive.primaryBgHover).toMatch(/^#[0-9a-f]{6}$/i);
    expect(light.interactive.primaryBgActive).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it('produces different values for light and dark', () => {
    expect(light.text.default).not.toBe(dark.text.default);
    expect(light.bg.default).not.toBe(dark.bg.default);
  });

  it('light default bg is lighter than dark default bg', () => {
    const lightBg = parseInt(light.bg.default.slice(1), 16);
    const darkBg = parseInt(dark.bg.default.slice(1), 16);
    expect(lightBg).toBeGreaterThan(darkBg);
  });
});
