import { useMemo } from 'react';
import { Text as RNText } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { createTextStyle } from './Text.styles';
import type { TextProps } from './Text.types';

export function Text({ variant = 'body', color, weight, align, style, children, ...rest }: TextProps) {
  const { theme } = useLatty();
  const textStyle = useMemo(
    () => createTextStyle(theme, { variant, color, weight, align }),
    [theme, variant, color, weight, align]
  );

  return (
    <RNText style={[textStyle, style]} {...rest}>
      {children}
    </RNText>
  );
}
