import { useCallback, useMemo, useRef } from 'react';
import { findNodeHandle, PanResponder, UIManager, View } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import {
  createSliderRootStyle,
  createSliderTrackStyle,
  createSliderFillStyle,
  createSliderThumbStyle
} from './Slider.styles';
import type { SliderProps } from './Slider.types';

/**
 * Snaps a raw value to the nearest step within the min/max range.
 * @param raw - Unsnapped value.
 * @param min - Minimum value.
 * @param max - Maximum value.
 * @param step - Step increment.
 * @returns Snapped value.
 */
function snap(raw: number, min: number, max: number, step: number): number {
  const clamped = Math.min(max, Math.max(min, raw));
  return Math.round((clamped - min) / step) * step + min;
}

/**
 * Renders a themed horizontal slider with track, fill, and draggable thumb.
 * @param props - Slider configuration.
 * @returns Styled slider element.
 */
export function Slider({
  value = 0,
  min = 0,
  max = 100,
  step = 1,
  size = 'md',
  disabled = false,
  label,
  onValueChange,
  style,
  testID
}: SliderProps) {
  const { theme } = useLatty();
  const trackNodeRef = useRef<number | null>(null);
  const trackLayout = useRef({ x: 0, width: 0 });
  const callbackRef = useRef(onValueChange);
  callbackRef.current = onValueChange;

  const percentage = max > min ? ((value - min) / (max - min)) * 100 : 0;

  const rootStyle = useMemo(() => createSliderRootStyle(size), [size]);
  const trackStyle = useMemo(() => createSliderTrackStyle(size, theme), [size, theme]);
  const fillStyle = useMemo(() => createSliderFillStyle(percentage, size, theme), [percentage, size, theme]);
  const thumbStyle = useMemo(
    () => createSliderThumbStyle(percentage, size, disabled, theme),
    [percentage, size, disabled, theme]
  );

  const computeValue = useCallback(
    (pageX: number) => {
      const { x, width } = trackLayout.current;
      if (width === 0) return undefined;
      const ratio = Math.min(1, Math.max(0, (pageX - x) / width));
      return snap(min + ratio * (max - min), min, max, step);
    },
    [min, max, step]
  );

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => !disabled,
        onMoveShouldSetPanResponder: () => !disabled,
        onPanResponderGrant: (e) => {
          const node = trackNodeRef.current;
          if (node != null) {
            UIManager.measureInWindow(node, (x: number, _y: number, width: number) => {
              trackLayout.current = { x, width };
              const v = computeValue(e.nativeEvent.pageX);
              if (v !== undefined) callbackRef.current?.(v);
            });
          }
        },
        onPanResponderMove: (e) => {
          const v = computeValue(e.nativeEvent.pageX);
          if (v !== undefined) callbackRef.current?.(v);
        }
      }),
    [disabled, computeValue]
  );

  const increment = useCallback(() => {
    if (!disabled) onValueChange?.(snap(value + step, min, max, step));
  }, [disabled, value, step, min, max, onValueChange]);

  const decrement = useCallback(() => {
    if (!disabled) onValueChange?.(snap(value - step, min, max, step));
  }, [disabled, value, step, min, max, onValueChange]);

  return (
    <View
      style={[rootStyle, style]}
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityValue={{ min, max, now: value }}
      accessibilityActions={[
        { name: 'increment', label: 'Increment' },
        { name: 'decrement', label: 'Decrement' }
      ]}
      onAccessibilityAction={(event) => {
        if (event.nativeEvent.actionName === 'increment') increment();
        else if (event.nativeEvent.actionName === 'decrement') decrement();
      }}
      testID={testID}
      {...panResponder.panHandlers}
    >
      <View
        ref={(ref) => {
          trackNodeRef.current = ref ? (findNodeHandle(ref) ?? null) : null;
        }}
        style={trackStyle}
      >
        <View style={fillStyle} />
      </View>
      <View style={thumbStyle} />
    </View>
  );
}
