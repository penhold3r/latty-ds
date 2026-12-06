---
name: latty-react-native
description: >-
  Build React Native / Expo mobile UI with @latty-ds/react-native: LattyProvider, useLatty() theme access, native
  components (Button, Textfield, Dialog, Table…), brand theming via the provider config prop, dark mode. Use for any
  mobile Latty task. Web Components (lt-*) and CSS variables do not exist on native.
---

# Latty for React Native

`@latty-ds/react-native` is a **separate native implementation** of the design system (pure JS, no native linking;
RN 0.76+, React 18/19, Expo OK). It shares the token engine and prop vocabulary with web but **not** the elements:
components are React components (`Button`, not `lt-button`), styling is JS objects (not `--lt-*` CSS variables), and
events are RN-style (`onPress`, not `click`).

## Rules

1. Install `@latty-ds/react-native` **and** `@latty-ds/tokens` (peer dependency).
2. Wrap the app root in `<LattyProvider>`; every component reads the theme from context. Props: `config?` (same shape
   as web `configure()`: `{ colors, border, … }`), `colorScheme?` (`'light' | 'dark' | 'system'`, default `'system'`).
3. Read theme values with `useLatty()` → `{ theme, colorScheme }`. Style with `theme.semantic.*` (bg/text/border/
   interactive), `theme.spacing['4']` (px numbers), `theme.border.radiusScale.md`, `theme.layout.*`,
   `...theme.elevation[2]` (native shadow props). Never hardcode hex.
4. Keep `config` referentially stable (module constant or `useMemo`) — the theme regenerates when the reference changes.
5. Shared vocabulary still applies: `variant` (`primary|secondary|neutral|success|warning|error|info`; no `danger`),
   `appearance` (`filled|outlined|ghost`), `size` (`sm|md|lg`). Icons are passed by name (`iconStart="home"`).
6. Fonts: no URL auto-loading on native — load with `expo-font` / native linking.
7. Touch targets: respect `theme.layout.minTouchTarget`; give icon-only controls an `accessibilityLabel`.

## Looking up a component

Open the one file you need — the verbatim, authoritative prop types:
[`../../references/react-native/INDEX.md`](../../references/react-native/INDEX.md) → `../../references/react-native/<Name>.md`.
Don't assume a web prop exists on native (e.g. there is no `slot`, `part`, or attribute reflection).

## Minimal example

```tsx
import { LattyProvider, Surface, Text, Textfield, Button, useLatty } from '@latty-ds/react-native';

const config = { colors: { primary: '#4F46E5' } }; // stable reference

export default function App() {
  return (
    <LattyProvider config={config}>
      <Surface elevation={1} style={{ padding: 24 }}>
        <Text variant="h3">Create account</Text>
        <Textfield label="Email" />
        <Button variant="primary" onPress={() => {}}>
          Sign up
        </Button>
      </Surface>
    </LattyProvider>
  );
}
```

Docs: https://latty-ds.com/react-native/usage · /react-native/theming · /react-native/components
