import type { TextStyle, ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { DrawerAnchor } from './Drawer.types';

/**
 * Creates the drawer panel ViewStyle for a given anchor and size.
 * @param anchor - Edge the drawer slides in from.
 * @param size - Panel dimension in pixels (width for start/end, height for top/bottom).
 * @param topInset - Safe area top inset for status bar.
 * @param theme - Active Latty theme.
 * @returns Drawer panel style object.
 */
export function createDrawerPanelStyle(
  anchor: DrawerAnchor,
  size: number,
  topInset: number,
  theme: LattyTheme
): ViewStyle {
  const base: ViewStyle = {
    position: 'absolute',
    backgroundColor: theme.semantic.bg.surface,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8
  };

  const isHorizontal = anchor === 'start' || anchor === 'end';

  if (isHorizontal) {
    return {
      ...base,
      top: 0,
      bottom: 0,
      width: size,
      paddingTop: topInset,
      shadowOffset: { width: anchor === 'start' ? 2 : -2, height: 0 },
      ...(anchor === 'start' ? { left: 0 } : { right: 0 })
    };
  }

  if (anchor === 'top') {
    return {
      ...base,
      top: 0,
      left: 0,
      right: 0,
      height: size + topInset,
      paddingTop: topInset,
      shadowOffset: { width: 0, height: 2 }
    };
  }

  return {
    ...base,
    bottom: 0,
    left: 0,
    right: 0,
    height: size,
    borderTopLeftRadius: theme.border.radius * 2,
    borderTopRightRadius: theme.border.radius * 2,
    shadowOffset: { width: 0, height: -2 }
  };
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
    paddingHorizontal: theme.spacing['5'],
    paddingVertical: theme.spacing['4'],
    borderBottomWidth: 1,
    borderBottomColor: theme.semantic.border.default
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
    padding: theme.spacing['5']
  };
}

/**
 * Creates the bottom-anchor drag handle indicator ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Handle bar style object.
 */
export function createDrawerHandleStyle(theme: LattyTheme): ViewStyle {
  return {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.semantic.border.default,
    alignSelf: 'center',
    marginTop: theme.spacing['2'],
    marginBottom: theme.spacing['1']
  };
}
