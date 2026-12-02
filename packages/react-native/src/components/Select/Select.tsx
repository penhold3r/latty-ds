import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Modal, Pressable, ScrollView, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  getSelectSizeValues,
  getSelectColors,
  createSelectTriggerStyle,
  createSelectValueStyle,
  createSelectLabelStyle,
  createSelectHelperStyle,
  createSelectListStyle,
  createSelectOptionStyle,
  createSelectOptionLabelStyle,
  createSelectOptionDescStyle,
  createSelectGroupHeadingStyle
} from './Select.styles';
import type { SelectOption, SelectProps } from './Select.types';

/**
 * Checks whether a value is currently selected.
 * @param current - Current selection value.
 * @param optionValue - Option value to check.
 * @returns Whether the option is selected.
 */
function isSelected(current: string | string[] | undefined, optionValue: string): boolean {
  if (!current) return false;
  if (Array.isArray(current)) return current.includes(optionValue);
  return current === optionValue;
}

/**
 * Returns the display label for the current selection.
 * @param current - Current selection value.
 * @param options - Available options.
 * @returns Display text string or undefined.
 */
function getDisplayText(current: string | string[] | undefined, options: SelectOption[]): string | undefined {
  if (!current || (Array.isArray(current) && current.length === 0)) return undefined;
  if (Array.isArray(current)) {
    return current.map((v) => options.find((o) => o.value === v)?.label ?? v).join(', ');
  }
  return options.find((o) => o.value === current)?.label ?? current;
}

/**
 * Renders a dropdown selector with optional multi-select support.
 * @param props - Select configuration.
 * @returns Styled select element.
 */
export function Select({
  value,
  onValueChange,
  options,
  multiple = false,
  label,
  placeholder = 'Select an option',
  helperText,
  variant = 'default',
  size = 'md',
  disabled = false,
  clearable = false,
  style,
  testID
}: SelectProps) {
  const { theme } = useLatty();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [triggerLayout, setTriggerLayout] = useState<{ x: number; y: number; width: number; height: number } | null>(
    null
  );
  const triggerRef = useRef<React.ComponentRef<typeof View>>(null);
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (dropdownOpen) {
      setVisible(true);
      Animated.timing(anim, { toValue: 1, duration: 200, useNativeDriver: true }).start();
    } else {
      Animated.timing(anim, { toValue: 0, duration: 150, useNativeDriver: true }).start(({ finished }) => {
        if (finished) setVisible(false);
      });
    }
  }, [dropdownOpen, anim]);

  const sizeValues = useMemo(() => getSelectSizeValues(size), [size]);
  const colors = useMemo(() => getSelectColors(variant, theme.semantic), [variant, theme.semantic]);
  const triggerStyle = useMemo(
    () => createSelectTriggerStyle(size, colors, disabled, theme),
    [size, colors, disabled, theme]
  );
  const valueStyle = useMemo(() => createSelectValueStyle(size, !!value, theme), [size, value, theme]);
  const labelStyle = useMemo(() => createSelectLabelStyle(size, theme), [size, theme]);
  const helperStyle = useMemo(() => createSelectHelperStyle(size, colors, theme), [size, colors, theme]);
  const listStyle = useMemo(() => createSelectListStyle(theme), [theme]);
  const groupHeadingStyle = useMemo(() => createSelectGroupHeadingStyle(theme), [theme]);
  const descStyle = useMemo(() => createSelectOptionDescStyle(theme), [theme]);

  const displayText = useMemo(() => getDisplayText(value, options), [value, options]);

  const openDropdown = useCallback(() => {
    if (disabled) return;
    triggerRef.current?.measureInWindow((x: number, y: number, width: number, height: number) => {
      setTriggerLayout({ x, y, width, height });
      setDropdownOpen(true);
    });
  }, [disabled]);

  const handleSelect = useCallback(
    (optionValue: string) => {
      if (multiple) {
        const arr = Array.isArray(value) ? value : value ? [value] : [];
        const next = arr.includes(optionValue) ? arr.filter((v) => v !== optionValue) : [...arr, optionValue];
        onValueChange?.(next);
      } else {
        onValueChange?.(optionValue);
        setDropdownOpen(false);
      }
    },
    [multiple, value, onValueChange]
  );

  const handleClear = useCallback(() => {
    onValueChange?.(multiple ? [] : '');
  }, [multiple, onValueChange]);

  const closeDropdown = useCallback(() => setDropdownOpen(false), []);

  let lastGroup: string | undefined;

  return (
    <View style={style} testID={testID}>
      {label && <Text style={labelStyle}>{label}</Text>}

      <View ref={triggerRef} collapsable={false}>
        <Pressable onPress={openDropdown} disabled={disabled} style={triggerStyle} accessibilityRole="button">
          <Text style={valueStyle} numberOfLines={1}>
            {displayText ?? placeholder}
          </Text>
          {clearable && displayText && (
            <Pressable onPress={handleClear} hitSlop={6} accessibilityRole="button" accessibilityLabel="Clear">
              <LattyIcon name="xmark" size={sizeValues.iconSize - 2} color={theme.semantic.text.muted} />
            </Pressable>
          )}
          <LattyIcon name="caret-down" size={sizeValues.iconSize} color={theme.semantic.text.muted} />
        </Pressable>
      </View>

      {helperText && <Text style={helperStyle}>{helperText}</Text>}

      <Modal visible={visible} transparent animationType="none" onRequestClose={closeDropdown}>
        <Pressable style={{ flex: 1 }} onPress={closeDropdown} accessibilityRole="none">
          {triggerLayout && (
            <Animated.View
              style={{
                position: 'absolute',
                top: triggerLayout.y + triggerLayout.height + 4,
                left: triggerLayout.x,
                width: triggerLayout.width,
                transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [-4, 0] }) }]
              }}
            >
              <ScrollView style={listStyle} nestedScrollEnabled>
                {options.map((opt) => {
                  const sel = isSelected(value, opt.value);
                  const optStyle = createSelectOptionStyle(sel, !!opt.disabled, theme);
                  const optLabelStyle = createSelectOptionLabelStyle(sel, theme);

                  const showGroupHeading = opt.group && opt.group !== lastGroup;
                  lastGroup = opt.group;

                  return (
                    <View key={opt.value}>
                      {showGroupHeading && <Text style={groupHeadingStyle}>{opt.group}</Text>}
                      <Pressable
                        style={optStyle}
                        disabled={opt.disabled}
                        onPress={() => handleSelect(opt.value)}
                        accessibilityRole="menuitem"
                        accessibilityLabel={opt.label}
                        accessibilityState={{ selected: sel, disabled: !!opt.disabled }}
                      >
                        {opt.icon && <LattyIcon name={opt.icon} size={18} color={theme.semantic.text.muted} />}
                        <View style={{ flex: 1 }}>
                          <Text style={optLabelStyle}>{opt.label}</Text>
                          {opt.description && <Text style={descStyle}>{opt.description}</Text>}
                        </View>
                        {sel && <LattyIcon name="check" size={18} color={theme.semantic.interactive.primaryBg} />}
                      </Pressable>
                    </View>
                  );
                })}
              </ScrollView>
            </Animated.View>
          )}
        </Pressable>
      </Modal>
    </View>
  );
}
