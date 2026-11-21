import { useCallback, useMemo } from 'react';
import { Pressable, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import { getChipColors, getChipSizeValues, createChipContainerStyle, createChipLabelStyle } from './Chip.styles';
import type { ChipProps } from './Chip.types';

/**
 * Renders a themed chip with optional delete button and selectable toggle.
 * Supports filled and outlined appearances with pill shape.
 * @param props - Chip configuration.
 * @returns Styled chip element.
 */
export function Chip({
  variant = 'primary',
  appearance = 'filled',
  size = 'md',
  disabled = false,
  deletable = false,
  onDelete,
  selectable = false,
  selected = false,
  onSelectedChange,
  onPress,
  style,
  children,
  testID
}: ChipProps) {
  const { theme } = useLatty();

  const effectiveAppearance = selectable && selected ? 'filled' : appearance;
  const colors = useMemo(
    () => getChipColors(variant, effectiveAppearance, theme.semantic),
    [variant, effectiveAppearance, theme.semantic]
  );
  const sizeValues = useMemo(() => getChipSizeValues(size), [size]);
  const containerStyle = useMemo(
    () => createChipContainerStyle(colors, size, disabled, theme),
    [colors, size, disabled, theme]
  );
  const labelStyle = useMemo(() => createChipLabelStyle(colors, size, theme), [colors, size, theme]);

  const handlePress = useCallback(() => {
    if (disabled) return;
    if (selectable) onSelectedChange?.(!selected);
    else onPress?.();
  }, [disabled, selectable, selected, onSelectedChange, onPress]);

  const handleDelete = useCallback(() => {
    if (!disabled) onDelete?.();
  }, [disabled, onDelete]);

  const isInteractive = selectable || !!onPress;

  return (
    <Pressable
      onPress={isInteractive ? handlePress : undefined}
      disabled={disabled || !isInteractive}
      style={[containerStyle, style]}
      accessibilityRole={selectable ? 'checkbox' : 'button'}
      accessibilityState={selectable ? { checked: selected, disabled } : { disabled }}
      testID={testID}
    >
      {selectable && selected && <LattyIcon name="check" size={sizeValues.iconSize} color={colors.text} />}
      {typeof children === 'string' ? <Text style={labelStyle}>{children}</Text> : children}
      {deletable && (
        <Pressable onPress={handleDelete} accessibilityRole="button" accessibilityLabel="Remove" hitSlop={6}>
          <LattyIcon name="xmark" size={sizeValues.iconSize} color={colors.deleteBg} />
        </Pressable>
      )}
    </Pressable>
  );
}
