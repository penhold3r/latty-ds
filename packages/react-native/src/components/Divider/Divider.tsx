import { View } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import type { DividerProps } from './Divider.types';

export function Divider({ orientation = 'horizontal', style, ...rest }: DividerProps) {
  const { theme } = useLatty();

  const isHorizontal = orientation === 'horizontal';

  return (
    <View
      style={[
        {
          backgroundColor: theme.semantic.border.subtle,
          alignSelf: 'stretch',
          ...(isHorizontal
            ? { height: theme.border.width, width: '100%' }
            : { width: theme.border.width, height: '100%' })
        },
        style
      ]}
      accessibilityRole="none"
      {...rest}
    />
  );
}
