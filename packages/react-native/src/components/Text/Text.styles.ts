import { StyleSheet } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { TextVariant } from './Text.types';

interface VariantStyle {
  fontSize: number;
  fontWeight: '200' | '400' | '600';
  lineHeight: number;
  letterSpacing?: number;
  textTransform?: 'uppercase';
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

export function getVariantStyle(variant: TextVariant): VariantStyle {
  return VARIANT_MAP[variant];
}

export function createTextStyles(theme: LattyTheme) {
  return StyleSheet.create({
    base: {
      fontFamily: theme.typography.fontFamily
    }
  });
}
