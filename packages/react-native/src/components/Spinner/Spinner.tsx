import { ActivityIndicator } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import type { SpinnerProps, SpinnerSize, SpinnerVariant } from './Spinner.types';

const SIZE_MAP: Record<SpinnerSize, number> = {
  sm: 12,
  md: 16,
  lg: 24
};

function resolveSpinnerColor(variant: SpinnerVariant, semantic: { text: Record<string, string> }): string | undefined {
  if (variant === 'current') return undefined;
  return semantic.text[variant];
}

export function Spinner({ size = 'md', variant = 'current', color, style, ...rest }: SpinnerProps) {
  const { theme } = useLatty();
  const resolvedColor = color ?? resolveSpinnerColor(variant, theme.semantic);

  return (
    <ActivityIndicator
      size={SIZE_MAP[size] > 20 ? 'large' : 'small'}
      color={resolvedColor}
      style={[{ width: SIZE_MAP[size], height: SIZE_MAP[size] }, style]}
      accessibilityRole="progressbar"
      {...rest}
    />
  );
}
