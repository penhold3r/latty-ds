import type { ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { SliderSize } from './Slider.types';

interface SliderSizeValues {
  trackHeight: number;
  thumbSize: number;
}

const SIZE_MAP: Record<SliderSize, SliderSizeValues> = {
  sm: { trackHeight: 4, thumbSize: 14 },
  md: { trackHeight: 6, thumbSize: 18 },
  lg: { trackHeight: 8, thumbSize: 22 }
};

/**
 * Returns the dimension constants for a given slider size.
 * @param size - Slider size key.
 * @returns Track height and thumb size values.
 */
export function getSliderSizeValues(size: SliderSize): SliderSizeValues {
  return SIZE_MAP[size];
}

/**
 * Creates the slider root container ViewStyle.
 * @param size - Slider size key.
 * @returns Root container style object.
 */
export function createSliderRootStyle(size: SliderSize): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    height: s.thumbSize + 16,
    justifyContent: 'center'
  };
}

/**
 * Creates the slider track ViewStyle.
 * @param size - Slider size key.
 * @param theme - Active Latty theme.
 * @returns Track style object.
 */
export function createSliderTrackStyle(size: SliderSize, theme: LattyTheme): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    height: s.trackHeight,
    borderRadius: s.trackHeight / 2,
    backgroundColor: theme.semantic.border.strong,
    width: '100%'
  };
}

/**
 * Creates the filled portion of the slider track.
 * @param percentage - Fill percentage (0–100).
 * @param size - Slider size key.
 * @param theme - Active Latty theme.
 * @returns Filled track style object.
 */
export function createSliderFillStyle(percentage: number, size: SliderSize, theme: LattyTheme): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    position: 'absolute',
    left: 0,
    height: s.trackHeight,
    borderRadius: s.trackHeight / 2,
    backgroundColor: theme.semantic.interactive.primaryBg,
    width: `${percentage}%`
  };
}

/**
 * Creates the slider thumb ViewStyle.
 * @param percentage - Position percentage (0–100).
 * @param size - Slider size key.
 * @param disabled - Whether the slider is disabled.
 * @param theme - Active Latty theme.
 * @returns Thumb style object.
 */
export function createSliderThumbStyle(
  percentage: number,
  size: SliderSize,
  disabled: boolean,
  theme: LattyTheme
): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    position: 'absolute',
    width: s.thumbSize,
    height: s.thumbSize,
    borderRadius: s.thumbSize / 2,
    backgroundColor: theme.semantic.interactive.primaryBg,
    borderWidth: 2,
    borderColor: theme.semantic.bg.surface,
    left: `${percentage}%`,
    marginLeft: -(s.thumbSize / 2),
    top: '50%',
    marginTop: -(s.thumbSize / 2),
    opacity: disabled ? theme.state.disabledOpacity : 1,
    ...theme.elevation[2]
  };
}
