import { useMemo } from 'react';
import { ActivityIndicator } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { getSpinnerNativeSize, resolveSpinnerColor, createSpinnerStyle } from './Spinner.styles';
import type { SpinnerProps } from './Spinner.types';

export function Spinner({ size = 'md', variant = 'current', color, style, ...rest }: SpinnerProps) {
  const { theme } = useLatty();
  const resolvedColor = color ?? resolveSpinnerColor(variant, theme);
  const spinnerStyle = useMemo(() => createSpinnerStyle(size), [size]);

  return (
    <ActivityIndicator
      size={getSpinnerNativeSize(size)}
      color={resolvedColor}
      style={[spinnerStyle, style]}
      accessibilityRole="progressbar"
      {...rest}
    />
  );
}
