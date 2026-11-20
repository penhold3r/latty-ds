import type { ViewProps, ViewStyle } from 'react-native';

export type DividerOrientation = 'horizontal' | 'vertical';

export interface DividerProps extends Omit<ViewProps, 'style'> {
  orientation?: DividerOrientation;
  style?: ViewStyle;
}
