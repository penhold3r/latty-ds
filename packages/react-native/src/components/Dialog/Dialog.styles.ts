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
 * Returns the max width for a dialog size.
 * @param size - Dialog size variant.
 * @returns Width in pixels or undefined for fullscreen.
 */
export function getDialogWidth(size: DialogSize): number | undefined {
  return WIDTH_MAP[size];
}

/**
 * Creates the dialog panel ViewStyle.
 * @param size - Dialog size variant.
 * @param theme - Active Latty theme.
 * @returns Panel style object.
 */
export function createDialogPanelStyle(size: DialogSize, theme: LattyTheme): ViewStyle {
  const width = WIDTH_MAP[size];
  const isFullscreen = size === 'fullscreen';

  return {
    backgroundColor: theme.semantic.bg.surface,
    borderRadius: isFullscreen ? 0 : theme.border.radius,
    width: isFullscreen ? '100%' : '90%',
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
 * @param theme - Active Latty theme.
 * @returns Header style object.
 */
export function createDialogHeaderStyle(theme: LattyTheme): ViewStyle {
  return {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing['5'],
    borderBottomWidth: 1,
    borderBottomColor: theme.semantic.border.default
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

/**
 * Creates the dialog body ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Body style object.
 */
export function createDialogBodyStyle(theme: LattyTheme): ViewStyle {
  return {
    padding: theme.spacing['5']
  };
}
