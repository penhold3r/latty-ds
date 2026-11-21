import { useCallback, useMemo, useState } from 'react';
import { Modal, Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import { Calendar } from '../Calendar/Calendar';
import { parseDate } from '../Calendar/calendar-utils';
import {
  getDatePickerSizeValues,
  getDatePickerColors,
  createDatePickerInputStyle,
  createDatePickerValueStyle,
  createDatePickerLabelStyle,
  createDatePickerHelperStyle,
  createDatePickerBackdropStyle
} from './DatePicker.styles';
import type { DatePickerProps } from './DatePicker.types';

/**
 * Renders a date picker input that opens a {@link Calendar} in a modal.
 * Shows the selected date formatted by locale, with label and helper text.
 * @param props - Date picker configuration.
 * @returns Date picker input element with calendar modal.
 */
export function DatePicker({
  value,
  onValueChange,
  label,
  helperText,
  placeholder = 'Select a date',
  variant = 'default',
  size = 'md',
  disabled = false,
  min,
  max,
  locale = 'en-US',
  weekStart = 0,
  disabledDates,
  style,
  testID
}: DatePickerProps) {
  const { theme } = useLatty();
  const [modalOpen, setModalOpen] = useState(false);

  const sizeValues = useMemo(() => getDatePickerSizeValues(size), [size]);
  const colors = useMemo(() => getDatePickerColors(variant, theme.semantic), [variant, theme.semantic]);
  const inputStyle = useMemo(
    () => createDatePickerInputStyle(size, colors, disabled, theme),
    [size, colors, disabled, theme]
  );
  const valueStyle = useMemo(() => createDatePickerValueStyle(size, !!value, theme), [size, value, theme]);
  const labelStyle = useMemo(() => createDatePickerLabelStyle(size, theme), [size, theme]);
  const helperStyle = useMemo(() => createDatePickerHelperStyle(size, colors, theme), [size, colors, theme]);
  const backdropStyle = useMemo(() => createDatePickerBackdropStyle(theme), [theme]);

  const displayValue = useMemo(() => {
    if (!value) return undefined;
    const d = parseDate(value);
    if (!d) return undefined;
    return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(d);
  }, [value, locale]);

  const openCalendar = useCallback(() => {
    if (!disabled) setModalOpen(true);
  }, [disabled]);

  const handleSelect = useCallback(
    (iso: string) => {
      onValueChange?.(iso);
      setModalOpen(false);
    },
    [onValueChange]
  );

  return (
    <View style={style} testID={testID}>
      {label && <Text style={labelStyle}>{label}</Text>}

      <Pressable onPress={openCalendar} disabled={disabled} style={inputStyle} accessibilityRole="button">
        <LattyIcon name="calendar" size={sizeValues.iconSize} color={theme.semantic.text.muted} />
        <Text style={valueStyle}>{displayValue ?? placeholder}</Text>
      </Pressable>

      {helperText && <Text style={helperStyle}>{helperText}</Text>}

      <Modal visible={modalOpen} transparent animationType="fade" onRequestClose={() => setModalOpen(false)}>
        <Pressable style={backdropStyle} onPress={() => setModalOpen(false)} accessibilityRole="none">
          <Pressable onPress={undefined} accessibilityRole="none">
            <Calendar
              value={value}
              onValueChange={handleSelect}
              min={min}
              max={max}
              locale={locale}
              weekStart={weekStart}
              disabledDates={disabledDates}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
