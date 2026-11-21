import type { TextStyle, ViewStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { AlertVariant, AlertAppearance } from './Alert.types';

interface AlertColors {
  bg: string;
  text: string;
  heading: string;
  border: string;
  icon: string;
}

const DEFAULT_ICON_MAP: Record<AlertVariant, string> = {
  default: 'info-circle',
  success: 'check-circle',
  warning: 'warning-triangle',
  error: 'xmark-circle',
  info: 'info-circle'
};

/**
 * Returns the default icon name for a given alert variant.
 * @param variant - Alert variant.
 * @returns Default icon name string.
 */
export function getDefaultAlertIcon(variant: AlertVariant): string {
  return DEFAULT_ICON_MAP[variant];
}

/**
 * Resolves the color set for an alert based on variant and appearance.
 * @param variant - Semantic color variant.
 * @param appearance - Visual appearance (filled, outlined, solid).
 * @param semantic - Resolved semantic tokens from the active theme.
 * @returns Color set for the alert.
 */
export function getAlertColors(
  variant: AlertVariant,
  appearance: AlertAppearance,
  semantic: SemanticTokens
): AlertColors {
  const textKey = variant === 'default' ? 'default' : variant;

  if (appearance === 'solid') {
    const bgKey = variant === 'default' ? 'neutralBg' : (`${variant}Bg` as keyof SemanticTokens['interactive']);
    const onKey =
      variant === 'default'
        ? 'onNeutral'
        : (`on${variant.charAt(0).toUpperCase()}${variant.slice(1)}` as keyof SemanticTokens['text']);
    const solidText = semantic.text[onKey] ?? '#FFFFFF';
    return {
      bg: semantic.interactive[bgKey] ?? semantic.interactive.neutralBg,
      text: solidText,
      heading: solidText,
      border: 'transparent',
      icon: solidText
    };
  }

  const subtleBgKey = variant === 'default' ? 'neutralSubtle' : (`${variant}Subtle` as keyof SemanticTokens['bg']);
  const variantText = (semantic.text as Record<string, string>)[textKey] ?? semantic.text.default;

  if (appearance === 'outlined') {
    const borderKey = variant === 'default' ? 'strong' : (`${variant}Strong` as keyof SemanticTokens['border']);
    return {
      bg: 'transparent',
      text: semantic.text.default,
      heading: variantText,
      border: semantic.border[borderKey] ?? semantic.border.strong,
      icon: variantText
    };
  }

  return {
    bg: semantic.bg[subtleBgKey] ?? semantic.bg.neutralSubtle,
    text: semantic.text.default,
    heading: variantText,
    border: 'transparent',
    icon: variantText
  };
}

/**
 * Creates the container ViewStyle for the alert.
 * @param colors - Resolved alert colors.
 * @param theme - Active Latty theme.
 * @returns Alert container style object.
 */
export function createAlertContainerStyle(colors: AlertColors, theme: LattyTheme): ViewStyle {
  return {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: theme.spacing['4'],
    borderRadius: theme.border.radius,
    backgroundColor: colors.bg,
    gap: theme.spacing['3'],
    ...(colors.border !== 'transparent' && {
      borderWidth: theme.border.width,
      borderColor: colors.border
    })
  };
}

/**
 * Creates the heading TextStyle for the alert.
 * @param colors - Resolved alert colors.
 * @param theme - Active Latty theme.
 * @returns Heading text style object.
 */
export function createAlertHeadingStyle(colors: AlertColors, theme: LattyTheme): TextStyle {
  return {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    fontFamily: theme.typography.fontFamily,
    color: colors.heading
  };
}

/**
 * Creates the body TextStyle for the alert.
 * @param colors - Resolved alert colors.
 * @param theme - Active Latty theme.
 * @returns Body text style object.
 */
export function createAlertBodyStyle(colors: AlertColors, theme: LattyTheme): TextStyle {
  return {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: theme.typography.fontFamily,
    color: colors.text
  };
}
