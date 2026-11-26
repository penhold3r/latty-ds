import { Easing, Platform } from 'react-native';
import { buildTokens, SPACE_BASE_PX, SPACE_STEPS, type Tokens, type LattyConfig } from '@latty-ds/tokens/core';
import defaultConfig from '@latty-ds/tokens/tokens.config.json';

const REM_BASE = 16;

/** React Native shadow properties mapped from a CSS box-shadow. */
export interface NativeShadow {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

/** Map of color names to either a single hex string or a step-based palette record. */
export type ColorPalette = Record<string, string | Record<string, string>>;

/** Spacing scale resolved to numeric pixel values. */
export interface ResolvedSpacing {
  [key: string]: number;
}

/** Border tokens resolved to numeric pixel values. */
export interface ResolvedBorder {
  radius: number;
  width: number;
  focusRingWidth: number;
}

/** Typography tokens resolved for React Native consumption. */
export interface ResolvedTypography {
  fontFamily: string;
}

/** Animation duration tokens resolved to milliseconds. */
export interface ResolvedDuration {
  instant: number;
  fast: number;
  moderate: number;
  slow: number;
}

/** Easing functions resolved from CSS cubic-bezier values. */
export interface ResolvedEasing {
  standard: (t: number) => number;
  emphasized: (t: number) => number;
}

// --- CSS string parsers (kept for backward compat of public exports) ---

/**
 * Converts a CSS rem string to a pixel number.
 * @param value - CSS rem value string (e.g. "0.5rem").
 * @returns Pixel equivalent using 16px base.
 */
export function parseRem(value: string): number {
  return parseFloat(value) * REM_BASE;
}

/**
 * Extracts the numeric pixel value from a CSS px string.
 * @param value - CSS px value string (e.g. "1px").
 * @returns Numeric pixel value.
 */
export function parsePx(value: string): number {
  return parseFloat(value);
}

/**
 * Extracts the numeric millisecond value from a CSS ms string.
 * @param value - CSS ms value string (e.g. "150ms").
 * @returns Numeric millisecond value.
 */
export function parseMs(value: string): number {
  return parseFloat(value);
}

/**
 * Strips surrounding quotes and trailing font-family fallbacks from a CSS value.
 * @param value - CSS font-family value string.
 * @returns Bare font name without quotes or fallbacks.
 */
export function stripQuotes(value: string): string {
  const first = value.split(',')[0].trim();
  return first.replace(/^["']|["']$/g, '');
}

// --- Token generation ---

/**
 * Builds the default token set from the bundled token config.
 * @returns Generated token set.
 */
function buildDefaultTokens(): Tokens {
  const cfg = (defaultConfig as { color: Record<string, string> }).color;
  return buildTokens({ color: cfg });
}

/**
 * Builds a full Tokens object from an optional config, merging overrides with defaults.
 * @param config - Optional Latty configuration with color overrides.
 * @returns Complete generated token set.
 */
export function buildFromConfig(config?: LattyConfig): Tokens {
  if (!config || !config.colors || Object.keys(config.colors).length === 0) {
    return buildDefaultTokens();
  }
  const baseColors = (defaultConfig as { color: Record<string, string> }).color;
  return buildTokens({ color: { ...baseColors, ...config.colors } });
}

// --- Resolvers that work from a Tokens object ---

/**
 * Extracts the color palette from a generated Tokens object.
 * @param tokens - Generated token set.
 * @returns Color palette with tint/shade steps per color name.
 */
export function resolveColorsFrom(tokens: Tokens): ColorPalette {
  return tokens.color;
}

/**
 * Builds the spacing scale as pixel values from constants.
 * @param _tokens - Generated token set (unused; spacing is derived from constants).
 * @returns Spacing map keyed by step number.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function resolveSpacingFrom(_tokens: Tokens): ResolvedSpacing {
  const result: ResolvedSpacing = {};
  for (let i = 0; i <= SPACE_STEPS; i++) {
    result[String(i)] = i * SPACE_BASE_PX;
  }
  return result;
}

/**
 * Resolves border tokens from CSS strings to numeric pixel values.
 * @param tokens - Generated token set.
 * @returns Border radius, width, and focus ring width in pixels.
 */
export function resolveBorderFrom(tokens: Tokens): ResolvedBorder {
  return {
    radius: parseRem(tokens.border.radius),
    width: parsePx(tokens.border.width),
    focusRingWidth: parsePx(tokens.border.focusRingWidth)
  };
}

/**
 * Resolves typography tokens for React Native consumption.
 * @param tokens - Generated token set.
 * @returns Typography settings with the primary font family.
 */
export function resolveTypographyFrom(tokens: Tokens): ResolvedTypography {
  return {
    fontFamily: stripQuotes(tokens.typography.fontFamilyPrimary)
  };
}

/**
 * Resolves animation duration tokens from CSS ms strings to numbers.
 * @param tokens - Generated token set.
 * @returns Duration values in milliseconds.
 */
export function resolveDurationFrom(tokens: Tokens): ResolvedDuration {
  return {
    instant: parseMs(tokens.duration.instant),
    fast: parseMs(tokens.duration.fast),
    moderate: parseMs(tokens.duration.moderate),
    slow: parseMs(tokens.duration.slow)
  };
}

/**
 * Parses a CSS cubic-bezier() value into four numeric control points.
 * @param css - CSS cubic-bezier string.
 * @returns Tuple of four control point numbers.
 */
function parseCubicBezier(css: string): [number, number, number, number] {
  const match = css.match(/cubic-bezier\(\s*([\d.]+)\s*,\s*([\d.-]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)/);
  if (!match) return [0.4, 0, 0.2, 1];
  return [parseFloat(match[1]), parseFloat(match[2]), parseFloat(match[3]), parseFloat(match[4])];
}

/**
 * Resolves easing tokens from CSS cubic-bezier values to RN Easing functions.
 * @param tokens - Generated token set.
 * @returns Standard and emphasized easing functions for the Animated API.
 */
export function resolveEasingFrom(tokens: Tokens): ResolvedEasing {
  const [s1, s2, s3, s4] = parseCubicBezier(tokens.ease.standard);
  const [e1, e2, e3, e4] = parseCubicBezier(tokens.ease.emphasized);
  return {
    standard: Easing.bezier(s1, s2, s3, s4),
    emphasized: Easing.bezier(e1, e2, e3, e4)
  };
}

const SHADOW_COLOR_CACHE = new Map<string, string>();

/**
 * Returns a cached RGB color string from the token shadow configuration.
 * @param tokens - Generated token set containing shadow RGB value.
 * @returns RGB color string for shadow rendering.
 */
function shadowColorFromTokens(tokens: Tokens): string {
  const rgb = tokens.shadow.rgb;
  let color = SHADOW_COLOR_CACHE.get(rgb);
  if (!color) {
    color = `rgb(${rgb})`;
    SHADOW_COLOR_CACHE.set(rgb, color);
  }
  return color;
}

/**
 * Converts a token elevation level to native shadow properties.
 * @param tokens - Generated token set containing elevation and shadow values.
 * @param level - Elevation level (0–5).
 * @returns Native shadow properties for iOS and Android.
 */
export function resolveElevationFrom(tokens: Tokens, level: number): NativeShadow {
  const css = tokens.elevation[String(level) as keyof typeof tokens.elevation] ?? 'none';
  if (css === 'none') {
    return {
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0
    };
  }

  const shadowColor = shadowColorFromTokens(tokens);
  const match = css.match(/0\s+(\d+)px\s+(\d+)px\s+(-?\d+)px\s+rgb\([^/]+\/\s*([\d.]+)\)/);

  if (!match) {
    return {
      shadowColor,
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
    shadowColor,
    shadowOffset: { width: 0, height: offsetY },
    shadowOpacity: opacity,
    shadowRadius: blur / 2,
    elevation: level
  };
}

// --- Border radius scale ---

/** Border radius scale for mobile components. */
export interface RadiusScale {
  /** 2dp: drawer handles, tiny decorative elements. */
  xs: number;
  /** 4dp: skeleton text shapes, tooltips. */
  sm: number;
  /** Base radius from the token system (default 8dp). Cards, buttons. */
  md: number;
  /** 12dp: bottom sheets, action sheets. */
  lg: number;
  /** 16dp: large surfaces, highlighted cards. */
  xl: number;
  /** 999dp: pills, badges, full circles. */
  full: number;
}

/**
 * Builds a radius scale from the base border radius token.
 * @param baseRadius - Base radius value in pixels.
 * @returns Radius scale with xs through full steps.
 */
export function resolveRadiusScale(baseRadius: number): RadiusScale {
  return {
    xs: Math.round(baseRadius * 0.25),
    sm: Math.round(baseRadius * 0.5),
    md: baseRadius,
    lg: Math.round(baseRadius * 1.5),
    xl: Math.round(baseRadius * 2),
    full: 999
  };
}

// --- Typography scale ---

/** Style properties for a single typography variant. */
export interface TypeVariantStyle {
  fontSize: number;
  fontWeight: string;
  lineHeight: number;
  letterSpacing?: number;
  textTransform?: 'uppercase' | 'lowercase' | 'capitalize' | 'none';
}

/** Map of variant names to their resolved style properties. */
export type TypographyScale = Record<string, TypeVariantStyle>;

/**
 * Returns the full mobile typography scale with all 15 variants.
 * @returns Typography variant map from display-2xl through label.
 */
export function resolveTypographyScale(): TypographyScale {
  return {
    'display-2xl': { fontSize: 56, fontWeight: '200', lineHeight: 62, letterSpacing: -1.12 },
    'display-xl': { fontSize: 48, fontWeight: '200', lineHeight: 53, letterSpacing: -0.96 },
    'display-lg': { fontSize: 40, fontWeight: '200', lineHeight: 46, letterSpacing: -0.4 },
    h1: { fontSize: 32, fontWeight: '600', lineHeight: 38, letterSpacing: -0.64 },
    h2: { fontSize: 28, fontWeight: '600', lineHeight: 35, letterSpacing: -0.28 },
    h3: { fontSize: 22, fontWeight: '600', lineHeight: 29 },
    h4: { fontSize: 20, fontWeight: '600', lineHeight: 27 },
    h5: { fontSize: 18, fontWeight: '600', lineHeight: 25 },
    h6: { fontSize: 16, fontWeight: '600', lineHeight: 22 },
    lead: { fontSize: 20, fontWeight: '400', lineHeight: 32 },
    body: { fontSize: 16, fontWeight: '400', lineHeight: 26 },
    'body-sm': { fontSize: 14, fontWeight: '400', lineHeight: 22 },
    caption: { fontSize: 12, fontWeight: '400', lineHeight: 18 },
    overline: { fontSize: 11, fontWeight: '600', lineHeight: 13, letterSpacing: 0.88, textTransform: 'uppercase' },
    label: { fontSize: 14, fontWeight: '600', lineHeight: 20 }
  };
}

// --- Layout tokens (mobile-specific) ---

/** Mobile-specific layout constants for screen and content spacing. */
export interface LayoutTokens {
  screenPadding: number;
  cardPadding: number;
  sectionGap: number;
  minTouchTarget: number;
}

/**
 * Returns mobile-specific layout tokens with platform-aware touch targets.
 * @returns Layout constants for padding, gaps, and touch targets.
 */
export function resolveLayout(): LayoutTokens {
  return {
    screenPadding: 16,
    cardPadding: 16,
    sectionGap: 24,
    minTouchTarget: Platform.OS === 'ios' ? 44 : 48
  };
}

// --- State tokens ---

/** Opacity values for interactive states. */
export interface StateTokens {
  disabledOpacity: number;
  pressedOpacity: number;
  scrimOpacity: number;
}

/**
 * Returns state opacity tokens, with scrim varying by color scheme.
 * @param mode - Active color scheme.
 * @returns State opacity values for disabled, pressed, and scrim states.
 */
export function resolveState(mode: 'light' | 'dark'): StateTokens {
  return {
    disabledOpacity: 0.4,
    pressedOpacity: 0.8,
    scrimOpacity: mode === 'dark' ? 0.5 : 0.4
  };
}

// --- Backward-compatible no-arg resolvers (delegate to default tokens) ---

let _defaultTokens: Tokens | null = null;
/**
 * Returns the lazily-initialized default token set.
 * @returns Cached default token set.
 */
function getDefaultTokens(): Tokens {
  if (!_defaultTokens) _defaultTokens = buildDefaultTokens();
  return _defaultTokens;
}

/**
 * Resolves the default color palette using built-in token config.
 * @returns Color palette from the default token set.
 */
export function resolveColors(): ColorPalette {
  return resolveColorsFrom(getDefaultTokens());
}

/**
 * Resolves the default spacing scale using built-in token config.
 * @returns Spacing map keyed by step number.
 */
export function resolveSpacing(): ResolvedSpacing {
  return resolveSpacingFrom(getDefaultTokens());
}

/**
 * Resolves the default border tokens using built-in token config.
 * @returns Border radius, width, and focus ring width in pixels.
 */
export function resolveBorder(): ResolvedBorder {
  return resolveBorderFrom(getDefaultTokens());
}

/**
 * Resolves the default typography tokens using built-in token config.
 * @returns Typography settings with the primary font family.
 */
export function resolveTypography(): ResolvedTypography {
  return resolveTypographyFrom(getDefaultTokens());
}

/**
 * Resolves the default duration tokens using built-in token config.
 * @returns Duration values in milliseconds.
 */
export function resolveDuration(): ResolvedDuration {
  return resolveDurationFrom(getDefaultTokens());
}

/**
 * Resolves a single elevation level to native shadow properties using defaults.
 * @param level - Elevation level (0–5).
 * @returns Native shadow properties for iOS and Android.
 */
export function resolveElevation(level: number): NativeShadow {
  return resolveElevationFrom(getDefaultTokens(), level);
}
