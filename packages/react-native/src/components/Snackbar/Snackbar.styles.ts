import type { TextStyle, ViewStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { SnackbarVariant } from './Snackbar.types';

interface SnackbarColors {
  bg: string;
  text: string;
  action: string;
  icon: string;
}

/**
 * Resolves the color set for a snackbar based on variant.
 * @param variant - Semantic color variant.
 * @param semantic - Resolved semantic tokens from the active theme.
 * @returns Color set for the snackbar.
 */
export function getSnackbarColors(variant: SnackbarVariant, semantic: SemanticTokens): SnackbarColors {
  if (variant === 'default') {
    return {
      bg: semantic.bg.inverse,
      text: semantic.text.inverse,
      action: semantic.text.onPrimary,
      icon: semantic.text.inverse
    };
  }

  const bgKey = `${variant}Bg` as keyof SemanticTokens['interactive'];
  const textKey = `on${variant.charAt(0).toUpperCase()}${variant.slice(1)}` as keyof SemanticTokens['text'];
  const solidText = semantic.text[textKey] ?? '#FFFFFF';

  return {
    bg: semantic.interactive[bgKey] ?? semantic.interactive.neutralBg,
    text: solidText,
    action: solidText,
    icon: solidText
  };
}

/**
 * Creates the container ViewStyle for the snackbar.
 * @param colors - Resolved snackbar colors.
 * @param theme - Active Latty theme.
 * @returns Snackbar container style object.
 */
export function createSnackbarContainerStyle(colors: SnackbarColors, theme: LattyTheme): ViewStyle {
  return {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing['3'],
    paddingHorizontal: theme.spacing['4'],
    borderRadius: theme.border.radius,
    backgroundColor: colors.bg,
    gap: theme.spacing['2'],
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4
  };
}

/**
 * Creates the message TextStyle for the snackbar.
 * @param colors - Resolved snackbar colors.
 * @param theme - Active Latty theme.
 * @returns Message text style object.
 */
export function createSnackbarMessageStyle(colors: SnackbarColors, theme: LattyTheme): TextStyle {
  return {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: theme.typography.fontFamily,
    color: colors.text
  };
}

/**
 * Creates the action button TextStyle for the snackbar.
 * @param colors - Resolved snackbar colors.
 * @param theme - Active Latty theme.
 * @returns Action button text style object.
 */
export function createSnackbarActionStyle(colors: SnackbarColors, theme: LattyTheme): TextStyle {
  return {
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '600',
    fontFamily: theme.typography.fontFamily,
    color: colors.action,
    textTransform: 'uppercase',
    letterSpacing: 0.65
  };
}

/**
 * Creates the close button ViewStyle for the snackbar.
 * @returns Close button style object.
 */
export function createSnackbarCloseStyle(): ViewStyle {
  return {
    opacity: 0.7,
    minWidth: 24,
    minHeight: 24,
    alignItems: 'center',
    justifyContent: 'center'
  };
}
