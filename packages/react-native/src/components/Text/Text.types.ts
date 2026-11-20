import type { TextProps as RNTextProps } from 'react-native';

export type TextVariant =
  | 'display-2xl'
  | 'display-xl'
  | 'display-lg'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'lead'
  | 'body'
  | 'body-sm'
  | 'caption'
  | 'overline'
  | 'label';

export type TextColor =
  | 'default'
  | 'subtle'
  | 'disabled'
  | 'primary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'inverse';

export interface TextProps extends Omit<RNTextProps, 'style'> {
  variant?: TextVariant;
  color?: TextColor;
  weight?: number;
  align?: 'left' | 'center' | 'right';
  style?: RNTextProps['style'];
  children?: React.ReactNode;
}
