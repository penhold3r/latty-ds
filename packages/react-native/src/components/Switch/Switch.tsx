import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { getSwitchColors, getSwitchSizeValues, createSwitchRootStyle, createSwitchLabelStyle } from './Switch.styles';
import type { SwitchProps } from './Switch.types';

/**
 * Renders a toggle switch with animated thumb slide and track color transition.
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
  const anim = useRef(new Animated.Value(checked ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: checked ? 1 : 0,
      duration: 200,
      useNativeDriver: false
    }).start();
  }, [checked, anim]);

  const colors = useMemo(() => getSwitchColors(variant, theme.semantic), [variant, theme.semantic]);
  const s = useMemo(() => getSwitchSizeValues(size), [size]);
  const rootStyle = useMemo(() => createSwitchRootStyle(labelPosition), [labelPosition]);
  const labelStyle = useMemo(
    () => (label ? createSwitchLabelStyle(size, disabled, theme) : undefined),
    [label, size, disabled, theme]
  );

  const travel = s.trackWidth - s.thumbSize - s.padding * 2;

  const uncheckedBg = disabled ? colors.trackDisabled : colors.track;
  const checkedBg = disabled ? colors.trackCheckedDisabled : colors.trackChecked;

  const trackBg = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [uncheckedBg, checkedBg]
  });

  const thumbLeft = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [s.padding, s.padding + travel]
  });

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
      <View style={{ width: s.trackWidth, height: s.trackHeight }}>
        <Animated.View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: s.trackHeight / 2,
            backgroundColor: trackBg
          }}
        />
        <Animated.View
          style={{
            position: 'absolute',
            top: s.padding,
            left: thumbLeft,
            width: s.thumbSize,
            height: s.thumbSize,
            borderRadius: s.thumbSize / 2,
            backgroundColor: '#FFFFFF',
            elevation: 3,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 4
          }}
        />
      </View>
      {label && <Text style={labelStyle}>{label}</Text>}
    </Pressable>
  );
}
