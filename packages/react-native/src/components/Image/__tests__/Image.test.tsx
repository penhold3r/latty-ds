import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { LtImage } from '../Image';
import { createImageContainerStyle, createImageStyle, createFallbackStyle, createLoadingStyle } from '../Image.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown>) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(LtImage, props as never)));
}

describe('LtImage', () => {
  it('renders image element', () => {
    const html = render({ src: { uri: 'https://example.com/img.jpg' } });
    expect(html).toContain('Image');
  });

  it('renders with alt accessibility label', () => {
    const html = render({ src: { uri: 'https://example.com/img.jpg' }, alt: 'Photo' });
    expect(html).toContain('Photo');
  });

  it('renders loading indicator initially', () => {
    const html = render({ src: { uri: 'https://example.com/img.jpg' } });
    expect(html).toContain('ActivityIndicator');
  });

  it('accepts responsive prop', () => {
    const html = render({ src: { uri: 'https://example.com/img.jpg' }, responsive: true });
    expect(html).toContain('Image');
  });
});

describe('LtImage styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it('creates container with aspect ratio', () => {
    const style = createImageContainerStyle(undefined, undefined, 16 / 9, false, undefined, theme);
    expect(style.aspectRatio).toBeCloseTo(16 / 9);
  });

  it('creates responsive container with 100% width', () => {
    const style = createImageContainerStyle(undefined, undefined, undefined, true, undefined, theme);
    expect(style.width).toBe('100%');
  });

  it('creates container with fixed dimensions', () => {
    const style = createImageContainerStyle(200, 150, undefined, false, undefined, theme);
    expect(style.width).toBe(200);
    expect(style.height).toBe(150);
  });

  it('applies full border radius for rounded="full"', () => {
    const style = createImageContainerStyle(100, 100, undefined, false, 'full', theme);
    expect(style.borderRadius).toBe(9999);
  });

  it('applies numeric border radius', () => {
    const style = createImageContainerStyle(100, 100, undefined, false, 12, theme);
    expect(style.borderRadius).toBe(12);
  });

  it('defaults to theme border radius', () => {
    const style = createImageContainerStyle(100, 100, undefined, false, undefined, theme);
    expect(style.borderRadius).toBe(theme.border.radius);
  });

  it('creates image style with 100% dimensions', () => {
    const style = createImageStyle();
    expect(style.width).toBe('100%');
    expect(style.height).toBe('100%');
  });

  it('creates fallback with absolute positioning', () => {
    const style = createFallbackStyle(theme);
    expect(style.position).toBe('absolute');
  });

  it('creates loading with absolute positioning', () => {
    const style = createLoadingStyle();
    expect(style.position).toBe('absolute');
  });
});
