import type { ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { DividerOrientation } from './Divider.types';

export function createDividerStyle(theme: LattyTheme, orientation: DividerOrientation): ViewStyle {
  const isHorizontal = orientation === 'horizontal';
  return {
    backgroundColor: theme.semantic.border.subtle,
    alignSelf: 'stretch',
    ...(isHorizontal ? { height: theme.border.width, width: '100%' } : { width: theme.border.width, height: '100%' })
  };
}
