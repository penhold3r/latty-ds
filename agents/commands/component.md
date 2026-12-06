---
description: Look up the exact contract (props, events, slots, parts) for a Latty component
argument-hint: <name or tag, e.g. select | lt-select | Button (RN)>
---

Look up the Latty component "$ARGUMENTS" and report its contract.

1. Resolve the name: web tags are `lt-<name>`; React Native components are PascalCase. If unsure, search
   `${CLAUDE_PLUGIN_ROOT}/references/web/INDEX.md` and `${CLAUDE_PLUGIN_ROOT}/references/react-native/INDEX.md`.
2. Read `${CLAUDE_PLUGIN_ROOT}/references/web/<tag>.md` (and/or `references/react-native/<Name>.md`).
3. If `node_modules/@latty-ds/web/custom-elements.json` exists in the current project and its version differs from
   the plugin's, say so and prefer the installed manifest.
4. Answer concisely: purpose, the props that matter (with allowed values), events + detail shape, slots, JS-only
   properties, and one minimal usage snippet for the framework in use here. Flag gotchas (boolean attributes,
   `variant="error"` not `danger`, compound-component slots).
