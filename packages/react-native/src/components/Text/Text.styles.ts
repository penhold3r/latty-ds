import type { TextStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { TextVariant, TextColor } from './Text.types';

interface VariantStyle {
  fontSize: number;
  fontWeight: TextStyle['fontWeight'];
  lineHeight: number;
  letterSpacing?: number;
  textTransform?: TextStyle['textTransform'];
}

const VARIANT_MAP: Record<TextVariant, VariantStyle> = {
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

const COLOR_MAP: Record<TextColor, keyof LattyTheme['semantic']['text']> = {
  default: 'default',
  subtle: 'subtle',
  disabled: 'disabled',
  primary: 'primary',
  success: 'success',
  warning: 'warning',
  error: 'error',
  info: 'info',
  inverse: 'inverse'
};

/** Parameters for building a text style from theme tokens. */
export interface TextStyleParams {
  /** Typography variant to apply. */
  variant: TextVariant;
  /** Semantic color override. */
  color?: TextColor;
  /** Numeric font weight override. */
  weight?: number;
  /** Horizontal text alignment. */
  align?: TextStyle['textAlign'];
}

/**
 * Creates a React Native TextStyle from the theme and the given parameters.
 * Applies variant typography, optional color, weight override, and alignment.
 * @param theme - Active Latty theme.
 * @param params - Text style parameters.
 * @returns Fully resolved text style object.
 */
export function createTextStyle(theme: LattyTheme, params: TextStyleParams): TextStyle {
  const v = VARIANT_MAP[params.variant];
  return {
    fontFamily: theme.typography.fontFamily,
    fontSize: v.fontSize,
    fontWeight: params.weight ? (String(params.weight) as TextStyle['fontWeight']) : v.fontWeight,
    lineHeight: v.lineHeight,
    letterSpacing: v.letterSpacing,
    textTransform: v.textTransform,
    textAlign: params.align,
    color: params.color ? theme.semantic.text[COLOR_MAP[params.color]] : undefined
  };
}
