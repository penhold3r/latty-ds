import type { ViewProps, ViewStyle } from 'react-native';

/** Layout direction of the divider line. */
export type DividerOrientation = 'horizontal' | 'vertical';

/** Props for the {@link Divider} component. */
export interface DividerProps extends Omit<ViewProps, 'style'> {
  /** Divider orientation. Defaults to `"horizontal"`. */
  orientation?: DividerOrientation;
  /** Additional style applied to the divider. */
  style?: ViewStyle;
}
