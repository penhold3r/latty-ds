import type { ViewStyle } from 'react-native';

/** Props for the {@link Tooltip} component. */
export interface TooltipProps {
  /** Tooltip text content. */
  text: string;
  /** Whether the tooltip is currently visible. */
  visible?: boolean;
  /** Content the tooltip is attached to. */
  children: React.ReactNode;
  /** Additional style applied to the tooltip container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
