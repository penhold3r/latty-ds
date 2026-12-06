---
description: Generate a Latty configure() theme from a brand description or hex colors
argument-hint: <brand colors / fonts / mood, e.g. "indigo #4f46e5, Inter, sharp corners">
---

Create a Latty theme for: $ARGUMENTS

Use the `latty-theming` skill. Output (1) a `configure({...})` call (or `createStyleSheet()` + `<head>` injection if the
project is SSR — detect from the codebase), covering colors, font, border radius/width/contrast, elevation and theme
mode as warranted; (2) where to place it (app entry point); (3) any CSS that should use semantic tokens instead of
hardcoded values. Then apply it if the user agrees.
