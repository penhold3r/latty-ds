import type { ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { SurfaceElevation, SurfaceAppearance } from './Surface.types';

export function createSurfaceStyle(
  theme: LattyTheme,
  elevation: SurfaceElevation,
  appearance: SurfaceAppearance
): ViewStyle {
  return {
    backgroundColor: appearance === 'filled' ? theme.semantic.bg.surface : 'transparent',
    borderRadius: theme.border.radius,
    ...(appearance === 'outlined' && {
      borderWidth: theme.border.width,
      borderColor: theme.semantic.border.default
    }),
    ...theme.elevation[elevation]
  };
}
