import { useCallback, useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, View, Text } from 'react-native';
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
 * Checks whether a value string or array includes the given option value.
 * @param current - Current selection.
 * @param optionValue - Option value to check.
 * @returns True if selected.
 */
function isSelected(current: string | string[] | undefined, optionValue: string): boolean {
  if (!current) return false;
  if (Array.isArray(current)) return current.includes(optionValue);
  return current === optionValue;
}

/**
 * Builds the display text from the current selection and options list.
 * @param current - Current selection.
 * @param options - Available options.
 * @returns Display string, or undefined if nothing is selected.
 */
function getDisplayText(current: string | string[] | undefined, options: SelectOption[]): string | undefined {
  if (!current || (Array.isArray(current) && current.length === 0)) return undefined;

  if (Array.isArray(current)) {
    return current.map((v) => options.find((o) => o.value === v)?.label ?? v).join(', ');
  }

  return options.find((o) => o.value === current)?.label ?? current;
}

/**
 * Renders a select input that opens a scrollable option list in a modal.
 * Supports single and multi-select, grouped options, descriptions, icons,
 * clearable, and validation variants.
 * @param props - Select configuration.
 * @returns Select trigger and modal list.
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
  const [modalOpen, setModalOpen] = useState(false);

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

  const handleSelect = useCallback(
    (optionValue: string) => {
      if (multiple) {
        const arr = Array.isArray(value) ? value : value ? [value] : [];
        const next = arr.includes(optionValue) ? arr.filter((v) => v !== optionValue) : [...arr, optionValue];
        onValueChange?.(next);
      } else {
        onValueChange?.(optionValue);
        setModalOpen(false);
      }
    },
    [multiple, value, onValueChange]
  );

  const handleClear = useCallback(() => {
    onValueChange?.(multiple ? [] : '');
  }, [multiple, onValueChange]);

  let lastGroup: string | undefined;

  return (
    <View style={style} testID={testID}>
      {label && <Text style={labelStyle}>{label}</Text>}

      <Pressable
        onPress={() => {
          if (!disabled) setModalOpen(true);
        }}
        disabled={disabled}
        style={triggerStyle}
        accessibilityRole="button"
      >
        <Text style={valueStyle} numberOfLines={1}>
          {displayText ?? placeholder}
        </Text>
        {clearable && displayText && (
          <Pressable onPress={handleClear} hitSlop={6} accessibilityRole="button" accessibilityLabel="Clear">
            <LattyIcon name="xmark" size={sizeValues.iconSize - 2} color={theme.semantic.text.muted} />
          </Pressable>
        )}
        <LattyIcon name="nav-arrow-down" size={sizeValues.iconSize} color={theme.semantic.text.muted} />
      </Pressable>

      {helperText && <Text style={helperStyle}>{helperText}</Text>}

      <Modal visible={modalOpen} transparent animationType="fade" onRequestClose={() => setModalOpen(false)}>
        <Pressable
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: theme.semantic.bg.overlay
          }}
          onPress={() => setModalOpen(false)}
          accessibilityRole="none"
        >
          <Pressable onPress={undefined} accessibilityRole="none">
            <ScrollView style={listStyle}>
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
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
