import { useMemo } from 'react';
import { Text as RNText } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { createTextStyle } from './Text.styles';
import type { TextProps } from './Text.types';

/**
 * Renders themed text using the Latty type scale.
 * Applies variant typography, semantic color, and optional weight/alignment overrides.
 * @param props - Text configuration.
 * @returns Styled React Native Text element.
 */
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
