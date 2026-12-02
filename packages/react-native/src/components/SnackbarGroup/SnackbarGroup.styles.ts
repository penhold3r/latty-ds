import type { ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';

/**
 * Creates the snackbar group container ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Container style positioned at the bottom of the screen.
 */
export function createSnackbarGroupContainerStyle(theme: LattyTheme): ViewStyle {
  return {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: theme.spacing['4'],
    paddingBottom: theme.spacing['6'],
    gap: theme.spacing['2']
  };
}
