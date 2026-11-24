import type { TextStyle, ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { TabAppearance, TabSize } from './Tab.types';

const SIZE_MAP: Record<TabSize, { height: number; paddingH: number; fontSize: number; iconSize: number }> = {
  sm: { height: 32, paddingH: 10, fontSize: 13, iconSize: 16 },
  md: { height: 40, paddingH: 14, fontSize: 14, iconSize: 18 },
  lg: { height: 48, paddingH: 18, fontSize: 16, iconSize: 20 }
};

/**
 * Returns the dimension constants for a given tab size.
 * @param size - Tab size key.
 * @returns Height, padding, font size, and icon size values.
 */
export function getTabSizeValues(size: TabSize) {
  return SIZE_MAP[size];
}

/**
 * Creates the tab bar container ViewStyle.
 * @param appearance - Visual appearance (default or pills).
 * @param theme - Active Latty theme.
 * @returns Tab bar container style object.
 */
export function createTabBarStyle(appearance: TabAppearance, theme: LattyTheme): ViewStyle {
  return {
    flexDirection: 'row',
    alignItems: 'center',
    gap: appearance === 'pills' ? 6 : 0,
    ...(appearance === 'default'
      ? { borderBottomWidth: 1, borderBottomColor: theme.semantic.border.subtle }
      : {
          backgroundColor: theme.semantic.bg.surface,
          borderRadius: theme.border.radius,
          padding: theme.spacing['1']
        })
  };
}

/**
 * Creates the individual tab ViewStyle.
 * @param size - Tab size key.
 * @param active - Whether the tab is currently selected.
 * @param appearance - Visual appearance (default or pills).
 * @param disabled - Whether the tab is disabled.
 * @param theme - Active Latty theme.
 * @returns Individual tab style object.
 */
export function createTabStyle(
  size: TabSize,
  active: boolean,
  appearance: TabAppearance,
  disabled: boolean,
  theme: LattyTheme
): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: s.height,
    paddingHorizontal: s.paddingH,
    gap: 6,
    opacity: disabled ? 0.4 : 1,
    ...(appearance === 'pills'
      ? {
          borderRadius: theme.border.radius,
          backgroundColor: active ? theme.semantic.bg.default : 'transparent',
          ...(active
            ? {
                elevation: 2,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.1,
                shadowRadius: 3
              }
            : {})
        }
      : {
          borderBottomWidth: active ? 2 : 0,
          borderBottomColor: active ? theme.semantic.interactive.primaryBg : 'transparent',
          marginBottom: active ? -1 : 0
        })
  };
}

/**
 * Creates the tab label TextStyle.
 * @param size - Tab size key.
 * @param active - Whether the tab is currently selected.
 * @param appearance - Visual appearance (default or pills).
 * @param theme - Active Latty theme.
 * @returns Tab label text style object.
 */
export function createTabLabelStyle(
  size: TabSize,
  active: boolean,
  appearance: TabAppearance,
  theme: LattyTheme
): TextStyle {
  const s = SIZE_MAP[size];
  const isPill = appearance === 'pills';

  return {
    fontSize: s.fontSize,
    fontWeight: active ? '600' : '400',
    fontFamily: theme.typography.fontFamily,
    color:
      isPill && active
        ? theme.semantic.text.primary
        : active
          ? theme.semantic.interactive.primaryBg
          : theme.semantic.text.muted
  };
}
