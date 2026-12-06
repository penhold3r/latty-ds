---
name: latty-theming
description: >-
  Theme the Latty design system: change brand colors, fonts, border radius/width/contrast, flatten elevation, switch
  light/dark/system mode, SSR-safe token injection (configure(), createStyleSheet()), CSS overrides, icon providers.
  Use for any "make it match our brand", dark mode, or --lt-* token customization task on web. Not for React Native
  (use latty-react-native).
---

# Latty theming (web)

One base color per role generates a full OKLCH palette (50–900) with light **and** dark semantic mappings and
contrast-safe text on fills. You almost never hand-pick shades.

## Rules

1. Theme through `configure()` / `createStyleSheet()` from `@latty-ds/tokens/configure` — not by restyling components.
2. App/custom CSS uses **semantic tokens** (`--lt-bg-*`, `--lt-text-*`, `--lt-border-*`, `--lt-interactive-*`), never raw
   palette steps or literal hex. They flip automatically in dark mode. Full list: [`../../references/tokens.md`](../../references/tokens.md).
3. Don't pick label colors for filled surfaces — use `--lt-text-on-<role>`.
4. `configure()` runs once at the entry point, before components render. For SSR, inject `createStyleSheet()` output into
   `<head>` as `<style id="lt-tokens">` to avoid a flash of unstyled content.
5. `theme` is `'light' | 'dark' | 'system'`; `system` honors `prefers-color-scheme` and `[data-theme]` overrides.

## Full guide

Everything else (fonts incl. CDN/multi-font/heading font, border width & contrast, flat elevation, SSR per framework,
token overrides, CSS and component-level overrides, theme switching + persistence, icon providers) is in
[`theming.md`](./theming.md). Read the relevant section rather than the whole file.
