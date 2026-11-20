import type { TextStyle, ViewStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { SwitchVariant, SwitchSize } from './Switch.types';

interface SwitchColors {
  track: string;
  trackUnchecked: string;
  thumb: string;
  thumbUnchecked: string;
  border: string;
  borderUnchecked: string;
}

const SIZE_MAP: Record<
  SwitchSize,
  {
    trackWidth: number;
    trackHeight: number;
    thumbSize: number;
    thumbMargin: number;
    fontSize: number;
    lineHeight: number;
  }
> = {
  sm: { trackWidth: 32, trackHeight: 18, thumbSize: 14, thumbMargin: 2, fontSize: 14, lineHeight: 18 },
  md: { trackWidth: 40, trackHeight: 22, thumbSize: 18, thumbMargin: 2, fontSize: 16, lineHeight: 20 },
  lg: { trackWidth: 48, trackHeight: 26, thumbSize: 22, thumbMargin: 2, fontSize: 17, lineHeight: 22 }
};

/**
 * Resolves the color set for a switch based on variant and semantic tokens.
 * @param variant - Semantic color variant.
 * @param semantic - Resolved semantic tokens from the active theme.
 * @returns Color set for checked and unchecked states.
 */
export function getSwitchColors(variant: SwitchVariant, semantic: SemanticTokens): SwitchColors {
  const bgKey = `${variant}Bg` as keyof SemanticTokens['interactive'];
  return {
    track: semantic.interactive[bgKey] ?? semantic.interactive.primaryBg,
    trackUnchecked: semantic.bg.subtle,
    thumb: '#FFFFFF',
    thumbUnchecked: '#FFFFFF',
    border: 'transparent',
    borderUnchecked: semantic.border.input
  };
}

/**
 * Returns the dimension constants for a given switch size.
 * @param size - Switch size key.
 * @returns Track, thumb, and label dimension values.
 */
export function getSwitchSizeValues(size: SwitchSize) {
  return SIZE_MAP[size];
}

/**
 * Creates the track ViewStyle for the switch.
 * @param colors - Resolved switch colors.
 * @param size - Switch size key.
 * @param checked - Whether the switch is on.
 * @param disabled - Whether the switch is disabled.
 * @returns Track container style object.
 */
export function createTrackStyle(
  colors: SwitchColors,
  size: SwitchSize,
  checked: boolean,
  disabled: boolean
): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    width: s.trackWidth,
    height: s.trackHeight,
    borderRadius: s.trackHeight / 2,
    backgroundColor: checked ? colors.track : colors.trackUnchecked,
    borderWidth: checked ? 0 : 1.5,
    borderColor: checked ? 'transparent' : colors.borderUnchecked,
    justifyContent: 'center',
    opacity: disabled ? 0.4 : 1
  };
}

/**
 * Creates the thumb ViewStyle for the switch.
 * @param colors - Resolved switch colors.
 * @param size - Switch size key.
 * @param checked - Whether the switch is on.
 * @returns Thumb style object with correct position offset.
 */
export function createThumbStyle(colors: SwitchColors, size: SwitchSize, checked: boolean): ViewStyle {
  const s = SIZE_MAP[size];
  const travel = s.trackWidth - s.thumbSize - s.thumbMargin * 2;
  return {
    width: s.thumbSize,
    height: s.thumbSize,
    borderRadius: s.thumbSize / 2,
    backgroundColor: checked ? colors.thumb : colors.thumbUnchecked,
    marginLeft: checked ? s.thumbMargin + travel : s.thumbMargin,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5
  };
}

/**
 * Creates the root container ViewStyle for the switch row.
 * @param labelPosition - Whether the label is left or right of the track.
 * @returns Root container style object.
 */
export function createSwitchRootStyle(labelPosition: 'left' | 'right'): ViewStyle {
  return {
    flexDirection: labelPosition === 'left' ? 'row-reverse' : 'row',
    alignItems: 'center',
    gap: 10
  };
}

/**
 * Creates the label TextStyle for the switch.
 * @param size - Switch size key.
 * @param disabled - Whether the switch is disabled.
 * @param theme - Active Latty theme.
 * @returns Label text style object.
 */
export function createSwitchLabelStyle(size: SwitchSize, disabled: boolean, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    fontSize: s.fontSize,
    lineHeight: s.lineHeight,
    fontFamily: theme.typography.fontFamily,
    color: disabled ? theme.semantic.text.disabled : theme.semantic.text.default
  };
}
