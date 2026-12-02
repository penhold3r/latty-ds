import type { TextStyle, ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { PaginationSize } from './Pagination.types';

const SIZE_MAP: Record<PaginationSize, { buttonSize: number; fontSize: number; iconSize: number }> = {
  sm: { buttonSize: 28, fontSize: 12, iconSize: 14 },
  md: { buttonSize: 36, fontSize: 14, iconSize: 16 },
  lg: { buttonSize: 44, fontSize: 16, iconSize: 18 }
};

/**
 * Returns dimension constants for a given pagination size.
 * @param size - Pagination size key.
 * @returns Button size, font size, and icon size values.
 */
export function getPaginationSizeValues(size: PaginationSize) {
  return SIZE_MAP[size];
}

/**
 * Creates the pagination container ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Container style object.
 */
export function createPaginationContainerStyle(theme: LattyTheme): ViewStyle {
  return {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing['1']
  };
}

/**
 * Creates a pagination button ViewStyle.
 * @param size - Pagination size key.
 * @param active - Whether this is the active page button.
 * @param disabled - Whether the button is disabled.
 * @param theme - Active Latty theme.
 * @returns Button style object.
 */
export function createPaginationButtonStyle(
  size: PaginationSize,
  active: boolean,
  disabled: boolean,
  theme: LattyTheme
): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    width: s.buttonSize,
    height: s.buttonSize,
    borderRadius: s.buttonSize / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: active ? theme.semantic.interactive.primaryBg : 'transparent',
    opacity: disabled ? theme.state.disabledOpacity : 1
  };
}

/**
 * Creates the page number TextStyle.
 * @param size - Pagination size key.
 * @param active - Whether this is the active page button.
 * @param theme - Active Latty theme.
 * @returns Page number text style object.
 */
export function createPaginationTextStyle(size: PaginationSize, active: boolean, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    fontSize: s.fontSize,
    fontWeight: active ? '600' : '400',
    fontFamily: theme.typography.fontFamily,
    color: active ? theme.semantic.text.onPrimary : theme.semantic.text.default
  };
}
