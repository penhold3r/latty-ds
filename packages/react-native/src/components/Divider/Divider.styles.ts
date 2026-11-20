import type { ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { DividerOrientation } from './Divider.types';

/**
 * Creates the ViewStyle for a Divider line in the given orientation.
 * @param theme - Active Latty theme.
 * @param orientation - Horizontal or vertical layout.
 * @returns Divider style object spanning the full parent dimension.
 */
export function createDividerStyle(theme: LattyTheme, orientation: DividerOrientation): ViewStyle {
  const isHorizontal = orientation === 'horizontal';
  return {
    backgroundColor: theme.semantic.border.subtle,
    alignSelf: 'stretch',
    ...(isHorizontal ? { height: theme.border.width, width: '100%' } : { width: theme.border.width, height: '100%' })
  };
}
