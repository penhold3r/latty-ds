import { createContext, useCallback, useContext, useMemo } from 'react';
import { Platform, Pressable, ScrollView, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import { getTabSizeValues, createTabBarStyle, createTabStyle, createTabLabelStyle } from './Tab.styles';
import type { TabGroupProps, TabProps, TabAppearance, TabSize } from './Tab.types';

interface TabGroupContextValue {
  value?: string;
  onValueChange?: (value: string) => void;
  appearance: TabAppearance;
  size: TabSize;
}

const TabGroupContext = createContext<TabGroupContextValue | null>(null);

/**
 * Renders a horizontal scrollable tab bar that manages active tab state.
 * Provides appearance, size, and selection context to child {@link Tab} components.
 * @param props - Tab group configuration.
 * @returns Styled tab bar container.
 */
export function TabGroup({
  value,
  onValueChange,
  appearance = 'default',
  size = 'md',
  style,
  children,
  testID
}: TabGroupProps) {
  const { theme } = useLatty();

  const ctx = useMemo<TabGroupContextValue>(
    () => ({ value, onValueChange, appearance, size }),
    [value, onValueChange, appearance, size]
  );
  const barStyle = useMemo(() => createTabBarStyle(appearance, theme), [appearance, theme]);

  return (
    <TabGroupContext.Provider value={ctx}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[barStyle, style]}
        accessibilityRole="tablist"
        testID={testID}
      >
        {children}
      </ScrollView>
    </TabGroupContext.Provider>
  );
}

/**
 * Renders an individual tab button within a {@link TabGroup}.
 * Inherits appearance and size from the group context.
 * @param props - Tab configuration.
 * @returns Styled tab button element.
 */
export function Tab({ value, label, icon, disabled = false, style, testID }: TabProps) {
  const group = useContext(TabGroupContext);
  const { theme } = useLatty();

  const appearance = group?.appearance ?? 'default';
  const size = group?.size ?? 'md';
  const active = group?.value === value;
  const sizeValues = useMemo(() => getTabSizeValues(size), [size]);

  const tabStyle = useMemo(
    () => createTabStyle(size, active, appearance, disabled, theme),
    [size, active, appearance, disabled, theme]
  );
  const labelStyle = useMemo(
    () => createTabLabelStyle(size, active, appearance, theme),
    [size, active, appearance, theme]
  );

  const handlePress = useCallback(() => {
    if (!disabled) group?.onValueChange?.(value);
  }, [disabled, value, group]);

  const isPills = appearance === 'pills';
  const needsRemount = isPills && Platform.OS === 'android';

  return (
    <Pressable
      key={needsRemount ? (active ? 'active' : 'inactive') : undefined}
      onPress={handlePress}
      disabled={disabled}
      style={[tabStyle, style]}
      accessibilityRole="tab"
      accessibilityState={{ selected: active, disabled }}
      testID={testID}
    >
      {icon && <LattyIcon name={icon} size={sizeValues.iconSize} color={labelStyle.color as string} />}
      <Text style={labelStyle}>{label}</Text>
    </Pressable>
  );
}
