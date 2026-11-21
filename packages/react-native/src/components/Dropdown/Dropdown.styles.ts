import type { TextStyle, ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';

/**
 * Creates the dropdown menu overlay ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Overlay backdrop style object.
 */
export function createDropdownOverlayStyle(theme: LattyTheme): ViewStyle {
  return {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.semantic.bg.overlay
  };
}

/**
 * Creates the dropdown menu panel ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Menu panel style object.
 */
export function createDropdownMenuStyle(theme: LattyTheme): ViewStyle {
  return {
    backgroundColor: theme.semantic.bg.surface,
    borderRadius: theme.border.radius,
    paddingVertical: theme.spacing['2'],
    minWidth: 180,
    maxWidth: 320,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4
  };
}

/**
 * Creates a single dropdown item row ViewStyle.
 * @param disabled - Whether the item is disabled.
 * @param theme - Active Latty theme.
 * @returns Item row style object.
 */
export function createDropdownItemStyle(disabled: boolean, theme: LattyTheme): ViewStyle {
  return {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing['3'],
    paddingHorizontal: theme.spacing['4'],
    gap: theme.spacing['3'],
    opacity: disabled ? 0.4 : 1
  };
}

/**
 * Creates the dropdown item label TextStyle.
 * @param theme - Active Latty theme.
 * @returns Item label text style object.
 */
export function createDropdownItemLabelStyle(theme: LattyTheme): TextStyle {
  return {
    fontSize: 15,
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.default
  };
}
