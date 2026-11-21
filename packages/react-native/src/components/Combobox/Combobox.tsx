import { useCallback, useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, TextInput, View, Text } from 'react-native';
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
 * Checks whether a value includes the given option.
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
 * Builds display text from the current selection.
 * @param current - Current selection.
 * @param options - Available options.
 * @returns Display string, or undefined if nothing is selected.
 */
function getDisplayText(current: string | string[] | undefined, options: ComboboxOption[]): string | undefined {
  if (!current || (Array.isArray(current) && current.length === 0)) return undefined;
  if (Array.isArray(current)) {
    return current.map((v) => options.find((o) => o.value === v)?.label ?? v).join(', ');
  }
  return options.find((o) => o.value === current)?.label ?? current;
}

/**
 * Renders a combobox with searchable option list in a modal.
 * Extends the Select pattern with a TextInput filter, grouped options,
 * "no results" message, and optional new-value creation.
 * @param props - Combobox configuration.
 * @returns Combobox trigger and modal list.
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
  const [modalOpen, setModalOpen] = useState(false);
  const [query, setQuery] = useState('');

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

  const handleSelect = useCallback(
    (optionValue: string) => {
      if (multiple) {
        const arr = Array.isArray(value) ? value : value ? [value] : [];
        const next = arr.includes(optionValue) ? arr.filter((v) => v !== optionValue) : [...arr, optionValue];
        onValueChange?.(next);
      } else {
        onValueChange?.(optionValue);
        setModalOpen(false);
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

  const openModal = useCallback(() => {
    if (!disabled) {
      setQuery('');
      setModalOpen(true);
    }
  }, [disabled]);

  let lastGroup: string | undefined;

  return (
    <View style={style} testID={testID}>
      {label && <Text style={labelStyle}>{label}</Text>}

      <Pressable onPress={openModal} disabled={disabled} style={triggerStyle} accessibilityRole="button">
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
              <ScrollView style={{ maxHeight: 260 }}>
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
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
