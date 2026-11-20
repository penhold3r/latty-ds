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

export function parseRem(value: string): number {
  return parseFloat(value) * REM_BASE;
}

export function parsePx(value: string): number {
  return parseFloat(value);
}

export function parseMs(value: string): number {
  return parseFloat(value);
}

export function stripQuotes(value: string): string {
  const first = value.split(',')[0].trim();
  return first.replace(/^["']|["']$/g, '');
}

export interface NativeShadow {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

const SHADOW_COLOR = `rgb(${t.shadow.rgb})`;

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

export function resolveElevation(level: number): NativeShadow {
  const css = t.elevation[String(level)] ?? 'none';
  return parseBoxShadow(css, level);
}

export type ColorPalette = Record<string, string | Record<string, string>>;

export function resolveColors(): ColorPalette {
  return t.color;
}

export interface ResolvedSpacing {
  [key: string]: number;
}

export function resolveSpacing(): ResolvedSpacing {
  const result: ResolvedSpacing = {};
  for (const [key, value] of Object.entries(t.spacing.px)) {
    result[key] = parsePx(value);
  }
  return result;
}

export interface ResolvedBorder {
  radius: number;
  width: number;
  focusRingWidth: number;
}

export function resolveBorder(): ResolvedBorder {
  return {
    radius: parseRem(t.border.radius),
    width: parsePx(t.border.width),
    focusRingWidth: parsePx(t.border.focusRingWidth)
  };
}

export interface ResolvedTypography {
  fontFamily: string;
}

export function resolveTypography(): ResolvedTypography {
  return {
    fontFamily: stripQuotes(t.typography.fontFamilyPrimary)
  };
}

export interface ResolvedDuration {
  instant: number;
  fast: number;
  moderate: number;
  slow: number;
}

export function resolveDuration(): ResolvedDuration {
  return {
    instant: parseMs(t.duration.instant),
    fast: parseMs(t.duration.fast),
    moderate: parseMs(t.duration.moderate),
    slow: parseMs(t.duration.slow)
  };
}
