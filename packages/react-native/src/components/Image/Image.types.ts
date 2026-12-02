import type { ImageSourcePropType, ViewStyle } from 'react-native';

/** Props for the {@link LtImage} component. */
export interface LtImageProps {
  /** Image source (URI object or require). */
  src: ImageSourcePropType;
  /** Aspect ratio expressed as width/height (e.g. 16/9, 1). */
  aspectRatio?: number;
  /** Border radius. `"full"` makes the image circular. */
  rounded?: number | 'full';
  /** Whether the image stretches to fill its parent width. Defaults to `false`. */
  responsive?: boolean;
  /** Fixed width when not responsive. */
  width?: number;
  /** Fixed height when not responsive. */
  height?: number;
  /** Fallback content shown on load error. */
  fallback?: React.ReactNode;
  /** Accessibility label for the image. */
  alt?: string;
  /** Additional style applied to the container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
