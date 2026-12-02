import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Modal, Pressable, ScrollView, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import { createDropdownMenuStyle, createDropdownItemStyle, createDropdownItemLabelStyle } from './Dropdown.styles';
import type { DropdownProps } from './Dropdown.types';

/**
 * Renders a dropdown menu triggered by its children, with animated open/close.
 * @param props - Dropdown configuration.
 * @returns Styled dropdown element.
 */
export function Dropdown({ open: controlledOpen, onClose, items, onSelect, children, style, testID }: DropdownProps) {
  const { theme } = useLatty();
  const [internalOpen, setInternalOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [triggerLayout, setTriggerLayout] = useState<{ x: number; y: number; width: number; height: number } | null>(
    null
  );
  const triggerRef = useRef<React.ComponentRef<typeof View>>(null);
  const anim = useRef(new Animated.Value(0)).current;

  const isOpen = controlledOpen ?? internalOpen;

  useEffect(() => {
    if (isOpen) {
      triggerRef.current?.measureInWindow((x: number, y: number, width: number, height: number) => {
        setTriggerLayout({ x, y, width, height });
        setVisible(true);
        Animated.timing(anim, { toValue: 1, duration: 200, useNativeDriver: true }).start();
      });
    } else {
      Animated.timing(anim, { toValue: 0, duration: 150, useNativeDriver: true }).start(({ finished }) => {
        if (finished) {
          setVisible(false);
          setTriggerLayout(null);
        }
      });
    }
  }, [isOpen, anim]);

  const menuStyle = useMemo(() => createDropdownMenuStyle(theme), [theme]);
  const labelStyle = useMemo(() => createDropdownItemLabelStyle(theme), [theme]);

  const hide = useCallback(() => {
    setInternalOpen(false);
    onClose?.();
  }, [onClose]);

  const handleSelect = useCallback(
    (value: string) => {
      onSelect?.(value);
      hide();
    },
    [onSelect, hide]
  );

  const toggle = useCallback(() => {
    if (controlledOpen !== undefined) return;
    setInternalOpen((prev) => !prev);
  }, [controlledOpen]);

  return (
    <View style={style} testID={testID}>
      <View ref={triggerRef} collapsable={false}>
        <Pressable onPress={toggle} accessibilityRole="button" accessibilityState={{ expanded: isOpen }}>
          {children}
        </Pressable>
      </View>
      <Modal visible={visible} transparent animationType="none" onRequestClose={hide}>
        <Pressable style={{ flex: 1 }} onPress={hide} accessibilityRole="none">
          {triggerLayout && (
            <Animated.View
              style={{
                position: 'absolute',
                top: triggerLayout.y + triggerLayout.height + 4,
                left: triggerLayout.x,
                minWidth: Math.max(triggerLayout.width, 180),
                maxWidth: 320,
                transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [-4, 0] }) }]
              }}
            >
              <ScrollView style={menuStyle} nestedScrollEnabled>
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
              </ScrollView>
            </Animated.View>
          )}
        </Pressable>
      </Modal>
    </View>
  );
}
