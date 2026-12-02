# @latty-ds/react-native

React Native components for the Latty design system — native UI backed by `@latty-ds/tokens`.

Every component consumes design tokens through a theme context, supporting light/dark color schemes and runtime brand customization via the same `configure()` API the web uses.

## Requirements

- React Native 0.76+
- React 18 or 19
- `@latty-ds/tokens` must be installed as a peer dependency

## Installation

```bash
pnpm add @latty-ds/react-native @latty-ds/tokens
```

## Setup

Wrap your app in `LattyProvider`:

```tsx
import { LattyProvider } from '@latty-ds/react-native';

export default function App() {
  return <LattyProvider>{/* your app */}</LattyProvider>;
}
```

### Color scheme

By default the provider follows the device setting. Pin it with `colorScheme`:

```tsx
<LattyProvider colorScheme="dark">
```

### Brand customization

Override brand colors the same way the web's `configure()` works:

```tsx
<LattyProvider config={{ colors: { primary: '#4F46E5' } }}>
```

The provider regenerates the full OKLCH palette at runtime — semantic tokens, contrast-aware interactive fills, and light/dark variants all derive from the override automatically.

## Usage

```tsx
import { Button, Text, Textfield, Badge } from '@latty-ds/react-native';

function SignUp() {
  return (
    <>
      <Text variant="h3">Create account</Text>
      <Textfield label="Email" size="md" />
      <Button variant="primary" onPress={() => {}}>
        Sign up
      </Button>
      <Badge variant="success">New</Badge>
    </>
  );
}
```

### Accessing the theme

Use `useLatty()` inside any component under the provider:

```tsx
import { useLatty } from '@latty-ds/react-native';

function Card({ children }) {
  const { theme, colorScheme } = useLatty();

  return (
    <View
      style={{
        backgroundColor: theme.semantic.bg.surface,
        borderRadius: theme.border.radiusScale.md,
        padding: theme.layout.cardPadding,
        ...theme.elevation[2]
      }}
    >
      {children}
    </View>
  );
}
```

### Theme structure

`useLatty()` returns a `LattyTheme` with:

| Key          | What it holds                                                                |
| ------------ | ---------------------------------------------------------------------------- |
| `colors`     | Full color palettes with tint/shade steps                                    |
| `spacing`    | Spacing scale in pixels (0–25)                                               |
| `border`     | `radius`, `width`, `focusRingWidth`, and `radiusScale` (xs/sm/md/lg/xl/full) |
| `typography` | `fontFamily` and `scale` (15 type variants from display-2xl to label)        |
| `duration`   | Animation durations: instant, fast, moderate, slow                           |
| `ease`       | Easing functions for `Animated`: standard, emphasized                        |
| `elevation`  | Shadow presets (levels 0–5) as native shadow properties                      |
| `layout`     | Mobile constants: screenPadding, cardPadding, sectionGap, minTouchTarget     |
| `state`      | Opacity tokens: disabledOpacity, pressedOpacity, scrimOpacity                |
| `semantic`   | Role-based colors: text, bg, border, interactive — all resolved to hex       |

### All components

```ts
import {
  Accordion,
  AccordionGroup,
  Alert,
  AppBar,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Calendar,
  Checkbox,
  Chip,
  Combobox,
  DatePicker,
  Dialog,
  Divider,
  Drawer,
  Dropdown,
  IconButton,
  LattyIcon,
  Link,
  List,
  ListItem,
  ListDivider,
  LtImage,
  Pagination,
  Progress,
  Radio,
  RadioGroup,
  Select,
  Skeleton,
  Slider,
  Snackbar,
  SnackbarGroup,
  Spinner,
  Surface,
  Switch,
  Tab,
  TabGroup,
  Table,
  Text,
  Textfield,
  Tooltip
} from '@latty-ds/react-native';
```

### TypeScript

All components and theme types are exported:

```tsx
import type { LattyTheme, LattyProviderProps, SemanticTokens, ButtonProps, TextVariant } from '@latty-ds/react-native';
```

## How it works

The token pipeline runs at provider mount time:

1. `@latty-ds/tokens/core` generates color palettes from your config using OKLCH math (via `culori`, pure JS — works in Hermes and JSC)
2. Semantic tokens are built with contrast-aware mapping (WCAG-checked text-on-fill colors)
3. CSS values from the token system are resolved to native-friendly numbers (px, ms, `Easing.bezier`)
4. The theme is split into shared primitives + per-scheme semantics and distributed via context

When no config is provided, the output matches the pre-built `tokens.json` exactly.

## License

MIT
