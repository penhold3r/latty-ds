# Latty plugin for AI coding agents

Gives an agent full, accurate context for building with [Latty](https://latty-ds.com) (`@latty-ds/*`): every component's
contract, the design tokens, theming, framework usage (HTML, React, Vue, Svelte) and React Native. This is for people
building apps **with** Latty — not for contributing to Latty itself (see the repo's `CLAUDE.md`).

## Install (Claude Code)

```text
/plugin marketplace add penhold3r/latty-ds
/plugin install latty@latty
```

Or from a local checkout: `claude --plugin-dir ./agents`.

## What you get

| Piece                      | Purpose                                                                                            |
| -------------------------- | -------------------------------------------------------------------------------------------------- |
| Skill `latty`              | Core rules, gotchas, component picker, install/usage/patterns guides, routing to exact contracts   |
| Skill `latty-theming`      | Brand colors, fonts, dark mode, `configure()` / `createStyleSheet()`, SSR, token overrides         |
| Skill `latty-react-native` | `LattyProvider`, `useLatty()`, native components and theming                                       |
| `/latty:component <name>`  | Look up one component's exact props / events / slots / parts                                       |
| `/latty:theme <brand>`     | Generate a `configure()` theme from a brand description                                            |
| `/latty:review [path]`     | Audit code for nonexistent props, token violations, a11y gaps (runs the `latty-ui-reviewer` agent) |
| Agent `latty-ui-reviewer`  | Read-only reviewer, grounded in the generated contracts                                            |

## Layout

```text
agents/
  .claude-plugin/plugin.json
  skills/{latty,latty-theming,latty-react-native}/SKILL.md   # hand-written judgment + guides
  commands/  agents/                                          # slash commands, subagent
  references/                                                 # GENERATED — never edit by hand
    web/INDEX.md, web/<lt-tag>.md      # props, events, slots, CSS parts/properties (48 elements)
    react-native/INDEX.md, <Name>.md   # verbatim prop types (37 components)
    tokens.md                          # semantic tokens, palette, spacing, radius, motion, z-index
    manifest.json                      # machine-readable catalog for tooling
```

`references/` is generated from `custom-elements.json`, `manifest.json`, `tokens.json` and the React Native `*.types.ts`
files by `pnpm codegen:agents` (run after `pnpm build`). CI fails on drift via `pnpm check:agents`, so contracts can't
go stale. The plugin version is derived from the package version.

## Other agents (Cursor, Codex, Gemini, …)

The plugin is plain Markdown. Point your agent's rules/instructions at `skills/latty/SKILL.md`; it links to everything
else by relative path.
