import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';
import type { LattyConfig } from '@latty-ds/tokens/core';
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
  /**
   * Design system configuration — same shape as the web's `configure()`.
   * Override brand colors, border radius, etc:
   * ```tsx
   * <LattyProvider config={{ colors: { primary: '#4F46E5' } }}>
   * ```
   * When omitted, uses the default palette from tokens.config.json.
   */
  config?: LattyConfig;
  /** Color scheme preference. Defaults to `"system"` to follow the device setting. */
  colorScheme?: ColorScheme;
  /** Child components that consume the theme via {@link useLatty}. */
  children?: ReactNode;
}

/**
 * Provides the Latty design system theme to the React Native component tree.
 * Resolves all design tokens once and distributes the active theme via context.
 * @param props - Provider props including optional config, colorScheme, and children.
 * @returns Context provider element wrapping the component tree.
 */
export function LattyProvider({ config, colorScheme = 'system', children }: LattyProviderProps) {
  const systemScheme = useRNColorScheme();

  const resolved: 'light' | 'dark' = colorScheme === 'system' ? (systemScheme ?? 'light') : colorScheme;

  const themes = useMemo(() => createTheme(config), [config]);

  const value = useMemo<LattyContextValue>(
    () => ({ theme: themes[resolved], colorScheme: resolved }),
    [themes, resolved]
  );

  return <LattyContext.Provider value={value}>{children}</LattyContext.Provider>;
}

/**
 * Accesses the current Latty theme and color scheme from context.
 * Must be called within a {@link LattyProvider}.
 * @returns The current theme and resolved color scheme.
 * @throws When called outside a LattyProvider tree.
 */
export function useLatty(): LattyContextValue {
  const ctx = useContext(LattyContext);
  if (!ctx) {
    throw new Error('useLatty must be used within a <LattyProvider>');
  }
  return ctx;
}
