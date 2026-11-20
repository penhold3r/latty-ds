import { useMemo } from 'react';
import { View } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { createDividerStyle } from './Divider.styles';
import type { DividerProps } from './Divider.types';

export function Divider({ orientation = 'horizontal', style, ...rest }: DividerProps) {
  const { theme } = useLatty();
  const dividerStyle = useMemo(() => createDividerStyle(theme, orientation), [theme, orientation]);

  return <View style={[dividerStyle, style]} accessibilityRole="none" {...rest} />;
}
