import type { ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { SkeletonShape } from './Skeleton.types';

const SHAPE_DEFAULTS: Record<SkeletonShape, { width: number; height: number }> = {
  text: { width: 200, height: 16 },
  circle: { width: 40, height: 40 },
  rect: { width: 200, height: 100 }
};

/**
 * Returns the default dimensions for a given skeleton shape.
 * @param shape - Skeleton shape key.
 * @returns Default width and height in pixels.
 */
export function getSkeletonDefaults(shape: SkeletonShape) {
  return SHAPE_DEFAULTS[shape];
}

/**
 * Creates the skeleton placeholder ViewStyle.
 * @param shape - Skeleton shape key.
 * @param width - Explicit width override.
 * @param height - Explicit height override.
 * @param theme - Active Latty theme.
 * @returns Skeleton style object.
 */
export function createSkeletonStyle(
  shape: SkeletonShape,
  width: number | undefined,
  height: number | undefined,
  theme: LattyTheme
): ViewStyle {
  const defaults = SHAPE_DEFAULTS[shape];
  const w = width ?? defaults.width;
  const h = height ?? defaults.height;

  return {
    width: w,
    height: h,
    backgroundColor: theme.semantic.bg.overlay,
    borderRadius: shape === 'circle' ? w / 2 : shape === 'text' ? theme.border.radiusScale.sm : theme.border.radius,
    overflow: 'hidden'
  };
}
