import tokens from '@latty-ds/tokens/tokens.json';

const REM_BASE = 16;

const t = tokens as unknown as {
  color: Record<string, string | Record<string, string>>;
  spacing: { px: Record<string, string>; rem: Record<string, string> };
  border: { radius: string; width: string; focusRingWidth: string };
  typography: { fontFamilyPrimary: string };
  elevation: Record<string, string>;
  shadow: { rgb: string };
  duration: { instant: string; fast: string; moderate: string; slow: string };
};

/**
 * Converts a rem CSS value to a device-independent pixel number.
 * @param value - CSS rem value (e.g. `"1.5rem"`).
 * @returns Pixel equivalent using a 16px base.
 */
export function parseRem(value: string): number {
  return parseFloat(value) * REM_BASE;
}

/**
 * Extracts the numeric pixel value from a CSS px string.
 * @param value - CSS px value (e.g. `"4px"`).
 * @returns Numeric pixel value.
 */
export function parsePx(value: string): number {
  return parseFloat(value);
}

/**
 * Extracts the numeric millisecond value from a CSS duration string.
 * @param value - CSS duration value (e.g. `"200ms"`).
 * @returns Numeric millisecond value.
 */
export function parseMs(value: string): number {
  return parseFloat(value);
}

/**
 * Strips surrounding quotes and trailing font-stack fallbacks from a CSS font value.
 * @param value - CSS font-family value (e.g. `'"Hanken Grotesk", sans-serif'`).
 * @returns Clean font family name.
 */
export function stripQuotes(value: string): string {
  const first = value.split(',')[0].trim();
  return first.replace(/^["']|["']$/g, '');
}

/** React Native shadow properties mapped from a CSS box-shadow. */
export interface NativeShadow {
  /** Shadow color as an rgb/rgba string. */
  shadowColor: string;
  /** Horizontal and vertical shadow offset in pixels. */
  shadowOffset: { width: number; height: number };
  /** Shadow opacity from 0 to 1. */
  shadowOpacity: number;
  /** Shadow blur radius in pixels. */
  shadowRadius: number;
  /** Android elevation level. */
  elevation: number;
}

const SHADOW_COLOR = `rgb(${t.shadow.rgb})`;

/**
 * Parses a CSS box-shadow string into React Native shadow properties.
 * @param css - CSS box-shadow value.
 * @param level - Elevation level used as Android elevation fallback.
 * @returns Resolved native shadow properties.
 */
function parseBoxShadow(css: string, level: number): NativeShadow {
  if (css === 'none') {
    return {
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0
    };
  }

  const match = css.match(/0\s+(\d+)px\s+(\d+)px\s+(-?\d+)px\s+rgb\([^/]+\/\s*([\d.]+)\)/);

  if (!match) {
    return {
      shadowColor: SHADOW_COLOR,
      shadowOffset: { width: 0, height: level },
      shadowOpacity: 0.1,
      shadowRadius: level * 2,
      elevation: level
    };
  }

  const offsetY = parseInt(match[1], 10);
  const blur = parseInt(match[2], 10);
  const opacity = parseFloat(match[4]);

  return {
    shadowColor: SHADOW_COLOR,
    shadowOffset: { width: 0, height: offsetY },
    shadowOpacity: opacity,
    shadowRadius: blur / 2,
    elevation: level
  };
}

/**
 * Resolves an elevation level to React Native shadow properties.
 * @param level - Elevation level (0–5).
 * @returns Native shadow properties for the given level.
 */
export function resolveElevation(level: number): NativeShadow {
  const css = t.elevation[String(level)] ?? 'none';
  return parseBoxShadow(css, level);
}

/** Map of color names to either a single hex string or a step-based palette record. */
export type ColorPalette = Record<string, string | Record<string, string>>;

/**
 * Returns the full color palette from the tokens source.
 * @returns All color primitives including palette steps.
 */
export function resolveColors(): ColorPalette {
  return t.color;
}

/** Spacing scale resolved to numeric pixel values. */
export interface ResolvedSpacing {
  [key: string]: number;
}

/**
 * Resolves the spacing token scale to numeric pixel values.
 * @returns Map of spacing keys to pixel numbers.
 */
export function resolveSpacing(): ResolvedSpacing {
  const result: ResolvedSpacing = {};
  for (const [key, value] of Object.entries(t.spacing.px)) {
    result[key] = parsePx(value);
  }
  return result;
}

/** Border tokens resolved to numeric pixel values. */
export interface ResolvedBorder {
  /** Default border radius in pixels. */
  radius: number;
  /** Default border width in pixels. */
  width: number;
  /** Focus ring width in pixels. */
  focusRingWidth: number;
}

/**
 * Resolves border tokens to numeric pixel values.
 * @returns Resolved border radius, width, and focus ring width.
 */
export function resolveBorder(): ResolvedBorder {
  return {
    radius: parseRem(t.border.radius),
    width: parsePx(t.border.width),
    focusRingWidth: parsePx(t.border.focusRingWidth)
  };
}

/** Typography tokens resolved for React Native consumption. */
export interface ResolvedTypography {
  /** Primary font family name without quotes or fallbacks. */
  fontFamily: string;
}

/**
 * Resolves typography tokens for React Native.
 * @returns Resolved font family.
 */
export function resolveTypography(): ResolvedTypography {
  return {
    fontFamily: stripQuotes(t.typography.fontFamilyPrimary)
  };
}

/** Animation duration tokens resolved to milliseconds. */
export interface ResolvedDuration {
  /** Near-instant duration for micro-interactions. */
  instant: number;
  /** Fast duration for quick transitions. */
  fast: number;
  /** Moderate duration for standard animations. */
  moderate: number;
  /** Slow duration for elaborate transitions. */
  slow: number;
}

/**
 * Resolves animation duration tokens to numeric milliseconds.
 * @returns Resolved duration values.
 */
export function resolveDuration(): ResolvedDuration {
  return {
    instant: parseMs(t.duration.instant),
    fast: parseMs(t.duration.fast),
    moderate: parseMs(t.duration.moderate),
    slow: parseMs(t.duration.slow)
  };
}
