import { useCallback, useMemo } from 'react';
import { Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import {
  getSwitchColors,
  createTrackStyle,
  createThumbStyle,
  createSwitchRootStyle,
  createSwitchLabelStyle
} from './Switch.styles';
import type { SwitchProps } from './Switch.types';

/**
 * Renders a themed toggle switch with optional label.
 * Uses Pressable for press feedback with style delegation to Switch.styles.
 * @param props - Switch configuration.
 * @returns Styled switch element.
 */
export function Switch({
  variant = 'primary',
  size = 'md',
  checked = false,
  onCheckedChange,
  disabled = false,
  label,
  labelPosition = 'right',
  style,
  testID
}: SwitchProps) {
  const { theme } = useLatty();

  const colors = useMemo(() => getSwitchColors(variant, theme.semantic), [variant, theme.semantic]);
  const rootStyle = useMemo(() => createSwitchRootStyle(labelPosition), [labelPosition]);
  const trackStyle = useMemo(
    () => createTrackStyle(colors, size, checked, disabled),
    [colors, size, checked, disabled]
  );
  const thumbStyle = useMemo(() => createThumbStyle(colors, size, checked), [colors, size, checked]);
  const labelStyle = useMemo(
    () => (label ? createSwitchLabelStyle(size, disabled, theme) : undefined),
    [label, size, disabled, theme]
  );

  const handlePress = useCallback(() => {
    if (!disabled) onCheckedChange?.(!checked);
  }, [disabled, checked, onCheckedChange]);

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={[rootStyle, style]}
      accessibilityRole="switch"
      accessibilityState={{ checked, disabled }}
      testID={testID}
    >
      <View style={trackStyle}>
        <View style={thumbStyle} />
      </View>
      {label && <Text style={labelStyle}>{label}</Text>}
    </Pressable>
  );
}
