import type { ViewStyle } from 'react-native';

/**
 * Creates the snackbar group container ViewStyle.
 * Positioned at the bottom of the screen with a gap between entries.
 * @returns Container style object.
 */
export function createSnackbarGroupContainerStyle(): ViewStyle {
  return {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 8
  };
}
