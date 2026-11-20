import { View } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import type { SurfaceProps } from './Surface.types';

export function Surface({ elevation = 0, appearance = 'filled', style, children, ...rest }: SurfaceProps) {
  const { theme } = useLatty();
  const shadow = theme.elevation[elevation];

  return (
    <View
      style={[
        {
          backgroundColor: appearance === 'filled' ? theme.semantic.bg.surface : 'transparent',
          borderRadius: theme.border.radius,
          ...(appearance === 'outlined' && {
            borderWidth: theme.border.width,
            borderColor: theme.semantic.border.default
          }),
          ...shadow
        },
        style
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}
