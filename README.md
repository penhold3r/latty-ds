# Latty Design System

> A lattice is an invisible grid that gives things their shape. Latty is that grid for your product.

![Version](https://img.shields.io/badge/version-1.0.0-6C4DE6) ![License](https://img.shields.io/badge/license-MIT-22c55e) ![Node](https://img.shields.io/badge/node-%E2%89%A524-339933?logo=nodedotjs&logoColor=white) ![Built with Lit](https://img.shields.io/badge/built_with-Lit-324FFF?logo=lit&logoColor=white) ![pnpm workspace](https://img.shields.io/badge/pnpm-workspace-F69220?logo=pnpm&logoColor=white) ![Web Components](https://img.shields.io/badge/Web_Components-lt--*-e11d48?logo=webcomponentsdotorg&logoColor=white)

Framework-agnostic design system built on design tokens and Web Components. One token change cascades through every component in every framework — no re-theming, no duplication.

**Docs:** https://latty-ds.com
**Design language:** [DESIGN.md](./DESIGN.md) — principles, foundations, component grammar, and contribution rules.

## Highlights

- **Token-first** — a single `tokens.config.json` drives CSS variables, JSON, and JS exports; full OKLCH colour palettes generated automatically.
- **Any framework** — components ship as standard Web Components (`lt-*`); React wrappers are auto-generated from the same manifest; React Native components consume the same tokens natively.
- **Themeable at runtime or build time** — call `configure()` in the browser to swap palettes on the fly, use `createStyleSheet()` at build time for zero FOUC, or pass a `config` prop to `LattyProvider` in React Native.
- **Accessible by default** — every component is tested with axe-core and validated with markuplint.
- **Monorepo, batteries included** — tokens, web components, icons, React wrappers, utilities, and a live documentation site all in one repo.

## Packages

| Package                                           | Description                                                    |
| ------------------------------------------------- | -------------------------------------------------------------- |
| [`@latty-ds/tokens`](packages/tokens)             | Design tokens → CSS variables, JSON, and JS exports            |
| [`@latty-ds/web`](packages/web)                   | Web Components (`lt-` prefix, built with Lit)                  |
| [`@latty-ds/icons`](packages/icons)               | Icon components with pluggable provider system                 |
| [`@latty-ds/react`](packages/react)               | React wrappers auto-generated from the web manifest            |
| [`@latty-ds/react-native`](packages/react-native) | Native React Native components backed by the same token system |
| [`@latty-ds/utils`](packages/utils)               | Shared internal utilities                                      |

## Installation

```bash
pnpm add @latty-ds/tokens @latty-ds/web
# or: npm install @latty-ds/tokens @latty-ds/web
```

Import the token CSS once at the root of your app:

```js
import '@latty-ds/tokens/dist/tokens.css';
import '@latty-ds/web';
```

### HTML / Web Components

```html
<lt-button variant="primary">Save changes</lt-button>
<lt-textfield label="Email" type="email" required></lt-textfield>
<lt-badge variant="success">Active</lt-badge>
```

### React

```bash
pnpm add @latty-ds/react
```

```tsx
import { Button, Textfield, Badge } from '@latty-ds/react';

<Button variant="primary">Save changes</Button>
<Textfield label="Email" type="email" required />
<Badge variant="success">Active</Badge>
```

### React Native

```bash
pnpm add @latty-ds/react-native @latty-ds/tokens
```

```tsx
import { LattyProvider, Button, Text, Badge } from '@latty-ds/react-native';

function App() {
  return (
    <LattyProvider config={{ colors: { primary: '#4F46E5' } }}>
      <Text variant="h3">Hello Latty</Text>
      <Button variant="primary" onPress={() => {}}>
        Save changes
      </Button>
      <Badge variant="success">Active</Badge>
    </LattyProvider>
  );
}
```

### Vue

Web Components work natively in Vue — no extra package needed:

```vue
<template>
  <lt-button variant="primary" @click="save">Save changes</lt-button>
  <lt-textfield label="Email" type="email" required></lt-textfield>
</template>
```

## Theming

Latty exposes a `configure()` API for runtime theming — useful for white-labelling, dark mode, or per-tenant colour schemes:

```ts
import { configure } from '@latty-ds/tokens/configure';

configure({
  colors: { primary: '#7c3aed' },
  font: { family: 'Inter, sans-serif' },
  border: { radius: '0.5rem' }
});
```

For **zero flash of unstyled content** at build time (Astro, Next.js, etc.), use `createStyleSheet()` and inject the result into your `<head>` before any components render:

```ts
import { createStyleSheet } from '@latty-ds/tokens/configure';

const css = createStyleSheet({ colors: { primary: '#7c3aed' } });
// inject as <style> in <head>
```

For **React Native**, pass the same config shape to `LattyProvider` — OKLCH palettes are generated at runtime in pure JS (no native deps):

```tsx
<LattyProvider config={{ colors: { primary: '#7c3aed' } }}>
```

## Working with agents

The [`agents/`](agents) directory is a **Claude Code plugin** that gives AI coding agents full context for building applications **with** Latty — exact contracts for every component (props, events, slots, CSS parts), design tokens, theming, framework usage (HTML, React, Vue, Svelte), and React Native.

```text
/plugin marketplace add penhold3r/latty-ds
/plugin install latty@latty
```

| Piece                                               | Covers                                                          |
| --------------------------------------------------- | --------------------------------------------------------------- |
| `latty` skill                                       | Core rules, gotchas, component picker, usage guides, patterns   |
| `latty-theming` skill                               | `configure()`/`createStyleSheet()`, colors, fonts, dark mode    |
| `latty-react-native` skill                          | `LattyProvider`, `useLatty()`, native components                |
| `/latty:component`, `/latty:theme`, `/latty:review` | Look up a contract, generate a theme, audit Latty usage         |
| `agents/references/`                                | Generated per-component contracts and tokens — never stale (CI) |

Other agents (Cursor, Codex, Gemini) can point their rules at `agents/skills/latty/SKILL.md`. See [`agents/README.md`](agents/README.md).

## Development

**Prerequisites:** Node.js ≥ 24, pnpm.

```bash
pnpm install          # install all workspace dependencies
pnpm dev              # build tokens + manifest, then start docs at localhost:3000
pnpm test             # run the full test suite (Vitest)
pnpm build            # build all packages
pnpm typecheck        # TypeScript type-check across the monorepo
pnpm lint             # ESLint across packages and docs
```

Additional tools:

```bash
pnpm codegen:wrappers # regenerate React wrappers after changing web components
pnpm bundle-size      # print per-component gzip sizes vs baseline
pnpm a11y             # Playwright + axe-core accessibility audit against the production docs build
```

## Architecture

```
packages/
  tokens/        # tokens.config.json → CSS vars, JSON, JS (OKLCH palette generation)
  web/           # Lit-based Web Components; builds custom-elements.json manifest
  icons/         # Iconoir-based icons with pluggable provider
  react/         # React wrappers (auto-generated from custom-elements.json)
  react-native/  # Native RN components consuming tokens via context
  utils/         # shared utilities — no external deps
docs/            # Docusaurus documentation site with live component demos
scripts/         # codegen, bundle analysis, boundary checks
```

Package boundary rule: within a package use relative imports; across packages use the declared `workspace:*` package name. A `check:boundaries` script (also runs on `git push`) enforces this.

## Contributing

1. Fork and clone the repo.
2. Install dependencies: `pnpm install`.
3. Create a feature branch.
4. Make changes, run `pnpm test && pnpm typecheck && pnpm lint`.
5. Commit following [Conventional Commits](https://www.conventionalcommits.org/) (`feat`, `fix`, `docs`, etc.) — a commit-msg hook enforces this.
6. Open a pull request.

To scaffold a new component: `/new-component <Name>` (via Claude Code) — generates the web component, tests, and docs page in one step.

## License

MIT
