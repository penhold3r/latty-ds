import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Modal, Pressable, ScrollView, TextInput, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  getComboboxSizeValues,
  getComboboxColors,
  createComboboxTriggerStyle,
  createComboboxValueStyle,
  createComboboxLabelStyle,
  createComboboxHelperStyle,
  createComboboxSearchStyle,
  createComboboxNoResultsStyle,
  createComboboxCreateStyle
} from './Combobox.styles';
import {
  createSelectListStyle,
  createSelectOptionStyle,
  createSelectOptionLabelStyle,
  createSelectOptionDescStyle,
  createSelectGroupHeadingStyle
} from '../Select/Select.styles';
import type { ComboboxOption, ComboboxProps } from './Combobox.types';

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
function getDisplayText(current: string | string[] | undefined, options: ComboboxOption[]): string | undefined {
  if (!current || (Array.isArray(current) && current.length === 0)) return undefined;
  if (Array.isArray(current)) {
    return current.map((v) => options.find((o) => o.value === v)?.label ?? v).join(', ');
  }
  return options.find((o) => o.value === current)?.label ?? current;
}

/**
 * Renders a searchable dropdown selector with optional multi-select and creatable support.
 * @param props - Combobox configuration.
 * @returns Styled combobox element.
 */
export function Combobox({
  value,
  onValueChange,
  options,
  multiple = false,
  creatable = false,
  label,
  placeholder = 'Search…',
  helperText,
  variant = 'default',
  size = 'md',
  disabled = false,
  clearable = false,
  style,
  testID
}: ComboboxProps) {
  const { theme } = useLatty();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [query, setQuery] = useState('');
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

  const sizeValues = useMemo(() => getComboboxSizeValues(size), [size]);
  const colors = useMemo(() => getComboboxColors(variant, theme.semantic), [variant, theme.semantic]);
  const triggerStyle = useMemo(
    () => createComboboxTriggerStyle(size, colors, disabled, theme),
    [size, colors, disabled, theme]
  );
  const valueStyle = useMemo(() => createComboboxValueStyle(size, !!value, theme), [size, value, theme]);
  const labelStyle = useMemo(() => createComboboxLabelStyle(size, theme), [size, theme]);
  const helperStyle = useMemo(() => createComboboxHelperStyle(size, colors, theme), [size, colors, theme]);
  const searchStyle = useMemo(() => createComboboxSearchStyle(theme), [theme]);
  const noResultsStyle = useMemo(() => createComboboxNoResultsStyle(theme), [theme]);
  const createStyle = useMemo(() => createComboboxCreateStyle(theme), [theme]);
  const listStyle = useMemo(() => createSelectListStyle(theme), [theme]);
  const groupHeadingStyle = useMemo(() => createSelectGroupHeadingStyle(theme), [theme]);
  const descStyle = useMemo(() => createSelectOptionDescStyle(theme), [theme]);

  const displayText = useMemo(() => getDisplayText(value, options), [value, options]);

  const filtered = useMemo(() => {
    if (!query.trim()) return options;
    const q = query.toLowerCase();
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

  const showCreate =
    creatable && query.trim() && !options.some((o) => o.label.toLowerCase() === query.trim().toLowerCase());

  const openDropdown = useCallback(() => {
    if (disabled) return;
    triggerRef.current?.measureInWindow((x: number, y: number, width: number, height: number) => {
      setTriggerLayout({ x, y, width, height });
      setQuery('');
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
        setQuery('');
      }
    },
    [multiple, value, onValueChange]
  );

  const handleCreate = useCallback(() => {
    const trimmed = query.trim();
    if (!trimmed) return;
    handleSelect(trimmed);
    setQuery('');
  }, [query, handleSelect]);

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
              <View style={listStyle}>
                <TextInput
                  style={searchStyle}
                  value={query}
                  onChangeText={setQuery}
                  placeholder={placeholder}
                  placeholderTextColor={theme.semantic.text.muted}
                  autoFocus
                  accessibilityLabel="Search options"
                />
                <ScrollView style={{ maxHeight: 260 }} nestedScrollEnabled keyboardShouldPersistTaps="handled">
                  {filtered.map((opt) => {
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
                  {filtered.length === 0 && !showCreate && <Text style={noResultsStyle}>No results found</Text>}
                  {showCreate && (
                    <Pressable onPress={handleCreate} accessibilityRole="button">
                      <Text style={createStyle}>Create &ldquo;{query.trim()}&rdquo;</Text>
                    </Pressable>
                  )}
                </ScrollView>
              </View>
            </Animated.View>
          )}
        </Pressable>
      </Modal>
    </View>
  );
}
