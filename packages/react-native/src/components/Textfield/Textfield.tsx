import { useCallback, useMemo, useRef, useState } from 'react';
import { Pressable, TextInput, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  getTextfieldColors,
  getTextfieldSizeValues,
  createTextfieldWrapperStyle,
  createInputRowStyle,
  createInputStyle,
  createLabelStyle,
  createHelperTextStyle
} from './Textfield.styles';
import type { TextfieldProps } from './Textfield.types';

/**
 * Renders a themed text input with label, helper text, start icon, and clearable support.
 * Wraps React Native's TextInput with Latty design token integration.
 * @param props - Textfield configuration.
 * @returns Styled text input element.
 */
export function Textfield({
  variant = 'default',
  size = 'md',
  label,
  helperText,
  disabled = false,
  iconStart,
  clearable = false,
  style,
  value,
  onChangeText,
  testID,
  ...rest
}: TextfieldProps) {
  const { theme } = useLatty();
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const colors = useMemo(() => getTextfieldColors(variant, theme.semantic), [variant, theme.semantic]);
  const sizeValues = useMemo(() => getTextfieldSizeValues(size), [size]);
  const wrapperStyle = useMemo(() => createTextfieldWrapperStyle(), []);
  const rowStyle = useMemo(
    () => createInputRowStyle(colors, size, focused, disabled, theme),
    [colors, size, focused, disabled, theme]
  );
  const inputStyle = useMemo(() => createInputStyle(colors, size, theme), [colors, size, theme]);
  const labelTextStyle = useMemo(
    () => (label ? createLabelStyle(colors, size, theme) : undefined),
    [label, colors, size, theme]
  );
  const helperTextStyle = useMemo(
    () => (helperText ? createHelperTextStyle(colors, size, theme) : undefined),
    [helperText, colors, size, theme]
  );

  const handleFocus = useCallback(
    (e: Parameters<NonNullable<TextfieldProps['onFocus']>>[0]) => {
      setFocused(true);
      rest.onFocus?.(e);
    },
    [rest.onFocus]
  );

  const handleBlur = useCallback(
    (e: Parameters<NonNullable<TextfieldProps['onBlur']>>[0]) => {
      setFocused(false);
      rest.onBlur?.(e);
    },
    [rest.onBlur]
  );

  const handleClear = useCallback(() => {
    onChangeText?.('');
    inputRef.current?.focus();
  }, [onChangeText]);

  const showClear = clearable && !!value && !disabled;

  const variantIconMap: Record<string, string> = {
    success: 'check-circle',
    warning: 'warning-triangle',
    error: 'xmark-circle'
  };
  const variantIconName = variantIconMap[variant];

  return (
    <View style={[wrapperStyle, style]} testID={testID}>
      {label && <Text style={labelTextStyle}>{label}</Text>}
      <View style={rowStyle}>
        {iconStart && <LattyIcon name={iconStart} size={sizeValues.iconSize} color={colors.icon} />}
        <TextInput
          ref={inputRef}
          style={inputStyle}
          value={value}
          onChangeText={onChangeText}
          editable={!disabled}
          placeholderTextColor={colors.placeholder}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...rest}
        />
        {showClear && (
          <Pressable onPress={handleClear} accessibilityRole="button" accessibilityLabel="Clear">
            <LattyIcon name="xmark" size={sizeValues.iconSize} color={colors.icon} />
          </Pressable>
        )}
        {!showClear && variantIconName && (
          <LattyIcon name={variantIconName} size={sizeValues.iconSize} color={colors.variantIcon} />
        )}
      </View>
      {helperText && <Text style={helperTextStyle}>{helperText}</Text>}
    </View>
  );
}
