import type { TextStyle, ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { DrawerAnchor } from './Drawer.types';

/**
 * Creates the drawer overlay backdrop ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Overlay backdrop style object.
 */
export function createDrawerOverlayStyle(theme: LattyTheme): ViewStyle {
  return {
    flex: 1,
    backgroundColor: theme.semantic.bg.overlay
  };
}

/**
 * Creates the drawer panel ViewStyle.
 * @param anchor - Edge the drawer slides in from.
 * @param width - Drawer width in pixels.
 * @param theme - Active Latty theme.
 * @returns Drawer panel style object.
 */
export function createDrawerPanelStyle(anchor: DrawerAnchor, width: number, theme: LattyTheme): ViewStyle {
  const base: ViewStyle = {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width,
    backgroundColor: theme.semantic.bg.surface,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: anchor === 'start' ? 2 : -2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 8
  };

  if (anchor === 'start') {
    base.left = 0;
  } else {
    base.right = 0;
  }

  return base;
}

/**
 * Creates the drawer header row ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Header row style object.
 */
export function createDrawerHeaderStyle(theme: LattyTheme): ViewStyle {
  return {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing['4'],
    paddingVertical: theme.spacing['4'],
    borderBottomWidth: 1,
    borderBottomColor: theme.semantic.border.subtle
  };
}

/**
 * Creates the drawer label TextStyle.
 * @param theme - Active Latty theme.
 * @returns Label text style object.
 */
export function createDrawerLabelStyle(theme: LattyTheme): TextStyle {
  return {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.default,
    flex: 1
  };
}

/**
 * Creates the drawer body content ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Body content style object.
 */
export function createDrawerBodyStyle(theme: LattyTheme): ViewStyle {
  return {
    flex: 1,
    padding: theme.spacing['4']
  };
}
