import type { TextStyle, ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { AccordionAppearance } from './Accordion.types';

/**
 * Creates the accordion container ViewStyle.
 * @param appearance - Visual appearance variant.
 * @param theme - Active Latty theme.
 * @returns Accordion container style object.
 */
export function createAccordionContainerStyle(appearance: AccordionAppearance, theme: LattyTheme): ViewStyle {
  const base: ViewStyle = {
    borderRadius: theme.border.radius,
    overflow: 'hidden'
  };

  const variants: Record<AccordionAppearance, ViewStyle> = {
    default: { backgroundColor: theme.semantic.bg.subtle, borderWidth: 1, borderColor: theme.semantic.border.default },
    filled: { backgroundColor: theme.semantic.bg.surface },
    outlined: { backgroundColor: 'transparent', borderWidth: 1, borderColor: theme.semantic.border.default },
    clean: { backgroundColor: 'transparent' }
  };

  return { ...base, ...variants[appearance] };
}

/**
 * Creates the accordion header row ViewStyle.
 * @param disabled - Whether the accordion is disabled.
 * @param theme - Active Latty theme.
 * @returns Header row style object.
 */
export function createAccordionHeaderStyle(disabled: boolean, theme: LattyTheme): ViewStyle {
  return {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing['4'],
    gap: theme.spacing['3'],
    opacity: disabled ? 0.6 : 1
  };
}

/**
 * Creates the accordion label TextStyle.
 * @param uppercase - Whether to render in small caps style.
 * @param theme - Active Latty theme.
 * @returns Label text style object.
 */
export function createAccordionLabelStyle(uppercase: boolean, theme: LattyTheme): TextStyle {
  return {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.default,
    ...(uppercase && { textTransform: 'uppercase' as const, letterSpacing: 0.8 })
  };
}

/**
 * Creates the pressed-state overrides for the accordion container (ports web hover).
 * @param appearance - Visual appearance variant.
 * @param theme - Active Latty theme.
 * @returns Pressed container style overrides.
 */
export function createAccordionPressedStyle(appearance: AccordionAppearance, theme: LattyTheme): ViewStyle {
  const variants: Record<AccordionAppearance, ViewStyle> = {
    default: { borderColor: theme.semantic.border.strong },
    filled: { backgroundColor: theme.semantic.bg.overlay },
    outlined: { borderColor: theme.semantic.border.strong },
    clean: {}
  };
  return variants[appearance];
}

/**
 * Creates the accordion body content TextStyle.
 * @param theme - Active Latty theme.
 * @returns Body text style object.
 */
export function createAccordionContentStyle(theme: LattyTheme): TextStyle {
  return {
    fontSize: 15,
    lineHeight: 24,
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.subtle
  };
}

/**
 * Creates the accordion body panel ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Body panel style object.
 */
export function createAccordionBodyStyle(theme: LattyTheme): ViewStyle {
  return {
    paddingHorizontal: theme.spacing['4'],
    paddingBottom: theme.spacing['4']
  };
}
