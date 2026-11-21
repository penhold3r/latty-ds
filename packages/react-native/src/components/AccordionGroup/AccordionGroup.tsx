import { createContext, useCallback, useContext } from 'react';
import { View } from 'react-native';
import type { AccordionGroupContextValue, AccordionGroupProps } from './AccordionGroup.types';

const AccordionGroupContext = createContext<AccordionGroupContextValue | null>(null);

/**
 * Returns the nearest AccordionGroup context, or null if none.
 * @returns Context value or null.
 */
export function useAccordionGroup(): AccordionGroupContextValue | null {
  return useContext(AccordionGroupContext);
}

/**
 * Manages a group of accordions, optionally restricting to single expansion.
 * Child Accordion components can read the group context via `useAccordionGroup`
 * to determine their open state and toggle behavior.
 * @param props - AccordionGroup configuration.
 * @returns Provider-wrapped accordion group.
 */
export function AccordionGroup({
  value,
  onValueChange,
  multiple = false,
  children,
  style,
  testID
}: AccordionGroupProps) {
  const toggle = useCallback(
    (key: string) => {
      if (value.includes(key)) {
        onValueChange(value.filter((k) => k !== key));
      } else {
        onValueChange(multiple ? [...value, key] : [key]);
      }
    },
    [value, onValueChange, multiple]
  );

  return (
    <AccordionGroupContext.Provider value={{ value, toggle }}>
      <View style={style} testID={testID}>
        {children}
      </View>
    </AccordionGroupContext.Provider>
  );
}
