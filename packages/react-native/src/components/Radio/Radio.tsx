import { createContext, useCallback, useContext, useMemo } from 'react';
import { Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import {
  getRadioColors,
  createOuterRingStyle,
  createDotStyle,
  createRadioRootStyle,
  createRadioLabelStyle,
  createRadioGroupStyle
} from './Radio.styles';
import type { RadioProps, RadioGroupProps, RadioVariant, RadioSize } from './Radio.types';

interface RadioGroupContextValue {
  value?: string;
  onValueChange?: (value: string) => void;
  variant: RadioVariant;
  size: RadioSize;
  disabled: boolean;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

/**
 * Renders a themed radio button with an outer ring, inner dot, and optional label.
 * When used inside a {@link RadioGroup}, inherits variant, size, disabled, and selection state.
 * @param props - Radio configuration.
 * @returns Styled radio element.
 */
export function Radio({
  variant: variantProp,
  size: sizeProp,
  value,
  checked: checkedProp,
  onPress: onPressProp,
  disabled: disabledProp,
  label,
  labelPosition = 'right',
  style,
  testID
}: RadioProps) {
  const group = useContext(RadioGroupContext);
  const { theme } = useLatty();

  const variant = variantProp ?? group?.variant ?? 'primary';
  const size = sizeProp ?? group?.size ?? 'md';
  const disabled = disabledProp ?? group?.disabled ?? false;
  const checked = checkedProp ?? (group ? group.value === value : false);
  const onPress = onPressProp ?? group?.onValueChange;

  const colors = useMemo(() => getRadioColors(variant, theme.semantic), [variant, theme.semantic]);
  const rootStyle = useMemo(() => createRadioRootStyle(labelPosition, size), [labelPosition, size]);
  const outerStyle = useMemo(
    () => createOuterRingStyle(colors, size, checked, disabled),
    [colors, size, checked, disabled]
  );
  const dotStyle = useMemo(() => createDotStyle(colors, size), [colors, size]);
  const labelStyle = useMemo(
    () => (label ? createRadioLabelStyle(size, disabled, theme) : undefined),
    [label, size, disabled, theme]
  );

  const handlePress = useCallback(() => {
    if (!disabled) onPress?.(value);
  }, [disabled, value, onPress]);

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={[rootStyle, style]}
      accessibilityRole="radio"
      accessibilityState={{ checked, disabled }}
      testID={testID}
    >
      <View style={outerStyle}>{checked && <View style={dotStyle} />}</View>
      {label && <Text style={labelStyle}>{label}</Text>}
    </Pressable>
  );
}

/**
 * Groups radio buttons and manages shared selection state.
 * Provides variant, size, disabled, and value context to child {@link Radio} components.
 * @param props - Radio group configuration.
 * @returns Styled radio group container.
 */
export function RadioGroup({
  value,
  onValueChange,
  variant = 'primary',
  size = 'md',
  disabled = false,
  orientation = 'vertical',
  label,
  style,
  children,
  testID
}: RadioGroupProps) {
  const ctx = useMemo<RadioGroupContextValue>(
    () => ({ value, onValueChange, variant, size, disabled }),
    [value, onValueChange, variant, size, disabled]
  );

  const groupStyle = useMemo(() => createRadioGroupStyle(orientation), [orientation]);

  return (
    <RadioGroupContext.Provider value={ctx}>
      <View style={[groupStyle, style]} accessibilityRole="radiogroup" accessibilityLabel={label} testID={testID}>
        {children}
      </View>
    </RadioGroupContext.Provider>
  );
}
