import { useMemo } from 'react';
import { View } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { getProgressColor, createProgressTrackStyle, createProgressFillStyle } from './Progress.styles';
import type { ProgressProps } from './Progress.types';

/**
 * Renders a horizontal progress bar with determinate or indeterminate state.
 * @param props - Progress bar configuration.
 * @returns Styled progress bar element.
 */
export function Progress({
  value = 0,
  max = 100,
  variant = 'primary',
  size = 'md',
  label,
  indeterminate = false,
  style,
  testID
}: ProgressProps) {
  const { theme } = useLatty();

  const color = useMemo(() => getProgressColor(variant, theme.semantic), [variant, theme.semantic]);
  const trackStyle = useMemo(() => createProgressTrackStyle(size, theme), [size, theme]);
  const percentage = indeterminate ? 40 : max > 0 ? (value / max) * 100 : 0;
  const fillStyle = useMemo(() => createProgressFillStyle(percentage, color, size), [percentage, color, size]);

  return (
    <View
      style={[trackStyle, style]}
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={indeterminate ? undefined : { min: 0, max, now: value }}
      testID={testID}
    >
      <View style={fillStyle} />
    </View>
  );
}
