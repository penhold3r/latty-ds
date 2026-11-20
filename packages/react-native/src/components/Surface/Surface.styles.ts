import type { ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { SurfaceElevation, SurfaceAppearance } from './Surface.types';

/**
 * Creates the ViewStyle for a Surface container with background, border radius, and elevation shadow.
 * @param theme - Active Latty theme.
 * @param elevation - Shadow elevation level (0–5).
 * @param appearance - Visual appearance (filled or outlined).
 * @returns Surface container style object.
 */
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
