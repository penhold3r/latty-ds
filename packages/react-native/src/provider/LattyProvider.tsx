import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';
import { createTheme, type LattyTheme, type ColorScheme } from '../tokens/theme';

/** Value provided by the Latty theme context. */
interface LattyContextValue {
  /** Fully resolved theme for the active color scheme. */
  theme: LattyTheme;
  /** Currently active color scheme after system preference resolution. */
  colorScheme: 'light' | 'dark';
}

const LattyContext = createContext<LattyContextValue | null>(null);

/** Props for the {@link LattyProvider} component. */
export interface LattyProviderProps {
  /** Color scheme preference. Defaults to `"system"` to follow the device setting. */
  colorScheme?: ColorScheme;
  /** Child components that consume the theme via {@link useLatty}. */
  children?: ReactNode;
}

/**
 * Provides the Latty design system theme to the React Native component tree.
 * Resolves all design tokens once and distributes the active theme via context.
 * @param props - Provider configuration.
 * @returns Context provider wrapping children.
 */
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

/**
 * Accesses the current Latty theme and color scheme from context.
 * Must be called within a {@link LattyProvider}.
 * @returns The active theme and resolved color scheme.
 * @throws If called outside of a LattyProvider.
 */
export function useLatty(): LattyContextValue {
  const ctx = useContext(LattyContext);
  if (!ctx) {
    throw new Error('useLatty must be used within a <LattyProvider>');
  }
  return ctx;
}
