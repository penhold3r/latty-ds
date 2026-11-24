import type { ViewStyle } from 'react-native';

/** Shape variant for the skeleton placeholder. */
export type SkeletonShape = 'text' | 'circle' | 'rect';

/** Props for the {@link Skeleton} component. */
export interface SkeletonProps {
  /** Shape of the placeholder. Defaults to `"rect"`. */
  shape?: SkeletonShape;
  /** Explicit width in pixels. */
  width?: number;
  /** Explicit height in pixels. */
  height?: number;
  /** Whether the skeleton pulses. Defaults to `true`. */
  animated?: boolean;
  /** Additional style applied to the skeleton container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
