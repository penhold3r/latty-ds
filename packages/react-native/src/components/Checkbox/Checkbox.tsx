import { useCallback, useMemo } from 'react';
import { Pressable, View, Text } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useLatty } from '../../provider/LattyProvider';
import {
  getCheckboxColors,
  getCheckboxSizeValues,
  createBoxStyle,
  createCheckboxRootStyle,
  createCheckboxLabelStyle
} from './Checkbox.styles';
import type { CheckboxProps } from './Checkbox.types';

/**
 * Renders a themed checkbox with check mark, indeterminate state, and optional label.
 * Uses react-native-svg for the check and indeterminate marks.
 * @param props - Checkbox configuration.
 * @returns Styled checkbox element.
 */
export function Checkbox({
  variant = 'primary',
  size = 'md',
  checked = false,
  indeterminate = false,
  onCheckedChange,
  disabled = false,
  label,
  labelPosition = 'right',
  style,
  testID
}: CheckboxProps) {
  const { theme } = useLatty();

  const colors = useMemo(() => getCheckboxColors(variant, theme.semantic), [variant, theme.semantic]);
  const sizeValues = useMemo(() => getCheckboxSizeValues(size), [size]);
  const isChecked = indeterminate || checked;
  const rootStyle = useMemo(() => createCheckboxRootStyle(labelPosition, size), [labelPosition, size]);
  const boxStyle = useMemo(
    () => createBoxStyle(colors, size, isChecked, disabled),
    [colors, size, isChecked, disabled]
  );
  const labelStyle = useMemo(
    () => (label ? createCheckboxLabelStyle(size, disabled, theme) : undefined),
    [label, size, disabled, theme]
  );

  const handlePress = useCallback(() => {
    if (!disabled) onCheckedChange?.(!checked);
  }, [disabled, checked, onCheckedChange]);

  const iconSize = sizeValues.box * 0.65;

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={[rootStyle, style]}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: indeterminate ? 'mixed' : checked, disabled }}
      testID={testID}
    >
      <View style={boxStyle}>
        {isChecked && (
          <Svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none">
            {indeterminate ? (
              <Path d="M5 12H19" stroke={colors.check} strokeWidth={sizeValues.checkStroke} strokeLinecap="round" />
            ) : (
              <Path
                d="M4 12L10 18L20 6"
                stroke={colors.check}
                strokeWidth={sizeValues.checkStroke}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </Svg>
        )}
      </View>
      {label && <Text style={labelStyle}>{label}</Text>}
    </Pressable>
  );
}
