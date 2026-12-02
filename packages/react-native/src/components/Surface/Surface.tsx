import { useMemo } from 'react';
import { View } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { createSurfaceStyle } from './Surface.styles';
import type { SurfaceProps } from './Surface.types';

/**
 * Renders a themed surface container with elevation shadow and optional border.
 * @param props - Surface configuration.
 * @returns Styled View element with shadow and background.
 */
export function Surface({ elevation = 0, appearance = 'filled', style, children, ...rest }: SurfaceProps) {
  const { theme } = useLatty();
  const surfaceStyle = useMemo(() => createSurfaceStyle(theme, elevation, appearance), [theme, elevation, appearance]);

  return (
    <View style={[surfaceStyle, style]} {...rest}>
      {children}
    </View>
  );
}
