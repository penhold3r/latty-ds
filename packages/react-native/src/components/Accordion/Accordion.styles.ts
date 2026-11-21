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
    filled: { backgroundColor: theme.semantic.bg.subtle },
    outlined: { borderWidth: 1, borderColor: theme.semantic.border.default },
    default: { backgroundColor: theme.semantic.bg.subtle, borderWidth: 1, borderColor: theme.semantic.border.subtle },
    clean: {}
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
    opacity: disabled ? 0.4 : 1
  };
}

/**
 * Creates the accordion label TextStyle.
 * @param theme - Active Latty theme.
 * @returns Label text style object.
 */
export function createAccordionLabelStyle(theme: LattyTheme): TextStyle {
  return {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.default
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
