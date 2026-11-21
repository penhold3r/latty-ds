import type { TextStyle, ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { DialogSize } from './Dialog.types';

const WIDTH_MAP: Record<DialogSize, number | undefined> = {
  sm: 400,
  md: 600,
  lg: 800,
  xl: 1000,
  fullscreen: undefined
};

/**
 * Returns the max-width for a given dialog size, or undefined for fullscreen.
 * @param size - Dialog size key.
 * @returns Max-width in pixels, or undefined.
 */
export function getDialogWidth(size: DialogSize): number | undefined {
  return WIDTH_MAP[size];
}

/**
 * Creates the backdrop overlay ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Backdrop style object.
 */
export function createBackdropStyle(theme: LattyTheme): ViewStyle {
  return {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.semantic.bg.overlay,
    padding: theme.spacing['6']
  };
}

/**
 * Creates the dialog panel ViewStyle.
 * @param size - Dialog size key.
 * @param theme - Active Latty theme.
 * @returns Dialog panel style object.
 */
export function createDialogPanelStyle(size: DialogSize, theme: LattyTheme): ViewStyle {
  const width = WIDTH_MAP[size];
  const isFullscreen = size === 'fullscreen';

  return {
    backgroundColor: theme.semantic.bg.surface,
    borderRadius: isFullscreen ? 0 : theme.border.radius,
    padding: theme.spacing['6'],
    width: isFullscreen ? '100%' : '100%',
    maxWidth: width,
    ...(isFullscreen && { flex: 1 }),
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8
  };
}

/**
 * Creates the dialog header ViewStyle.
 * @returns Header row style object.
 */
export function createDialogHeaderStyle(): ViewStyle {
  return {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16
  };
}

/**
 * Creates the dialog heading TextStyle.
 * @param theme - Active Latty theme.
 * @returns Heading text style object.
 */
export function createDialogHeadingStyle(theme: LattyTheme): TextStyle {
  return {
    fontSize: 20,
    fontWeight: '600',
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.default,
    flex: 1
  };
}
