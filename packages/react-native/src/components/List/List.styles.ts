import type { TextStyle, ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { ListSize } from './List.types';

const SIZE_MAP: Record<ListSize, { fontSize: number; lineHeight: number; gap: number; iconSize: number }> = {
  sm: { fontSize: 14, lineHeight: 20, gap: 6, iconSize: 16 },
  md: { fontSize: 16, lineHeight: 24, gap: 8, iconSize: 20 },
  lg: { fontSize: 18, lineHeight: 28, gap: 10, iconSize: 22 }
};

/**
 * Returns the dimension constants for a given list size.
 * @param size - List size key.
 * @returns Font size, line height, gap, and icon size values.
 */
export function getListSizeValues(size: ListSize) {
  return SIZE_MAP[size];
}

/**
 * Creates the container ViewStyle for the list.
 * @param size - List size key.
 * @returns List container style object.
 */
export function createListContainerStyle(size: ListSize): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    gap: s.gap
  };
}

/**
 * Creates the row ViewStyle for a list item.
 * @param size - List size key.
 * @param disabled - Whether the item is disabled.
 * @param theme - Active Latty theme.
 * @returns List item row style object.
 */
export function createListItemRowStyle(size: ListSize, disabled: boolean, theme: LattyTheme): ViewStyle {
  return {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZE_MAP[size].gap,
    paddingVertical: theme.spacing['2'],
    paddingHorizontal: theme.spacing['3'],
    opacity: disabled ? theme.state.disabledOpacity : 1
  };
}

/**
 * Creates the content TextStyle for a list item.
 * @param size - List size key.
 * @param theme - Active Latty theme.
 * @returns List item text style object.
 */
export function createListItemTextStyle(size: ListSize, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    flex: 1,
    fontSize: s.fontSize,
    lineHeight: s.lineHeight,
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.default
  };
}

/**
 * Creates the divider ViewStyle for the separator between list items.
 * @param theme - Active Latty theme.
 * @returns Divider line style object.
 */
export function createListDividerStyle(theme: LattyTheme): ViewStyle {
  return {
    height: 1,
    backgroundColor: theme.semantic.border.subtle,
    marginHorizontal: theme.spacing['3']
  };
}
