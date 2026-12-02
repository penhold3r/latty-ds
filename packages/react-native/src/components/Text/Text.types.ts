import type { TextProps as RNTextProps } from 'react-native';

/** Typography variant matching the Latty type scale. */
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

/** Semantic text color mapped to theme tokens. */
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

/** Props for the {@link Text} component. */
export interface TextProps extends Omit<RNTextProps, 'style'> {
  /** Typography variant from the Latty type scale. Defaults to `"body"`. */
  variant?: TextVariant;
  /** Semantic text color. When omitted, inherits from parent. */
  color?: TextColor;
  /** Numeric font weight override (e.g. 700 for bold). */
  weight?: number;
  /** Horizontal text alignment. */
  align?: 'left' | 'center' | 'right';
  /** Additional style applied after variant styles. */
  style?: RNTextProps['style'];
  /** Text content or nested elements. */
  children?: React.ReactNode;
}
