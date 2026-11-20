import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';
import { createTheme, type LattyTheme, type ColorScheme } from '../tokens/theme';

interface LattyContextValue {
  theme: LattyTheme;
  colorScheme: 'light' | 'dark';
}

const LattyContext = createContext<LattyContextValue | null>(null);

export interface LattyProviderProps {
  colorScheme?: ColorScheme;
  children: ReactNode;
}

export function LattyProvider({ colorScheme = 'system', children }: LattyProviderProps) {
  const systemScheme = useRNColorScheme();

  const resolved: 'light' | 'dark' = colorScheme === 'system' ? (systemScheme ?? 'light') : colorScheme;

  const themes = useMemo(() => createTheme(), []);

  const value = useMemo<LattyContextValue>(
    () => ({ theme: themes[resolved], colorScheme: resolved }),
    [themes, resolved]
  );

  return <LattyContext.Provider value={value}>{children}</LattyContext.Provider>;
}

export function useLatty(): LattyContextValue {
  const ctx = useContext(LattyContext);
  if (!ctx) {
    throw new Error('useLatty must be used within a <LattyProvider>');
  }
  return ctx;
}
