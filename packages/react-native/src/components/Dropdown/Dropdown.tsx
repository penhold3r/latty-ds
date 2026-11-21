import { useCallback, useMemo } from 'react';
import { Modal, Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  createDropdownOverlayStyle,
  createDropdownMenuStyle,
  createDropdownItemStyle,
  createDropdownItemLabelStyle
} from './Dropdown.styles';
import type { DropdownProps } from './Dropdown.types';

/**
 * Renders a dropdown menu overlay with selectable items.
 * Uses React Native `Modal` for proper layering above surrounding content.
 * @param props - Dropdown configuration.
 * @returns Trigger element plus a modal menu when open.
 */
export function Dropdown({ open = false, onClose, items, onSelect, children, style, testID }: DropdownProps) {
  const { theme } = useLatty();

  const overlayStyle = useMemo(() => createDropdownOverlayStyle(theme), [theme]);
  const menuStyle = useMemo(() => createDropdownMenuStyle(theme), [theme]);
  const labelStyle = useMemo(() => createDropdownItemLabelStyle(theme), [theme]);

  const handleSelect = useCallback(
    (value: string) => {
      onSelect?.(value);
      onClose?.();
    },
    [onSelect, onClose]
  );

  return (
    <View style={style} testID={testID}>
      {children}
      <Modal visible={open} transparent animationType="fade" onRequestClose={onClose}>
        <Pressable style={overlayStyle} onPress={onClose} accessibilityRole="none">
          <View style={menuStyle} accessibilityRole="menu">
            {items.map((item) => {
              const itemStyle = createDropdownItemStyle(!!item.disabled, theme);
              return (
                <Pressable
                  key={item.value}
                  style={itemStyle}
                  disabled={item.disabled}
                  onPress={() => handleSelect(item.value)}
                  accessibilityRole="menuitem"
                  accessibilityLabel={item.label}
                  accessibilityState={{ disabled: !!item.disabled }}
                >
                  {item.icon && <LattyIcon name={item.icon} size={18} color={theme.semantic.text.muted} />}
                  <Text style={labelStyle}>{item.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
