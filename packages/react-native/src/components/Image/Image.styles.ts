import type { ImageStyle, ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';

/**
 * Creates the image container ViewStyle.
 * @param width - Fixed width or undefined for responsive.
 * @param height - Fixed height or undefined.
 * @param aspectRatio - Aspect ratio value or undefined.
 * @param responsive - Whether the image fills parent width.
 * @param rounded - Border radius value or "full".
 * @param theme - Active Latty theme.
 * @returns Container style object.
 */
export function createImageContainerStyle(
  width: number | undefined,
  height: number | undefined,
  aspectRatio: number | undefined,
  responsive: boolean,
  rounded: number | 'full' | undefined,
  theme: LattyTheme
): ViewStyle {
  const radius = rounded === 'full' ? 9999 : (rounded ?? theme.border.radius);
  return {
    overflow: 'hidden',
    borderRadius: radius,
    backgroundColor: theme.semantic.bg.subtle,
    ...(responsive ? { width: '100%' } : width != null ? { width } : {}),
    ...(height != null && { height }),
    ...(aspectRatio != null && { aspectRatio })
  };
}

/**
 * Creates the image element ImageStyle.
 * @returns Image style object.
 */
export function createImageStyle(): ImageStyle {
  return {
    width: '100%',
    height: '100%'
  };
}

/**
 * Creates the fallback container ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Fallback style object.
 */
export function createFallbackStyle(theme: LattyTheme): ViewStyle {
  return {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.semantic.bg.subtle
  };
}

/**
 * Creates the loading indicator container ViewStyle.
 * @returns Loading container style object.
 */
export function createLoadingStyle(): ViewStyle {
  return {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center'
  };
}
