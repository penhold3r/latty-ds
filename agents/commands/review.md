---
description: Review UI code for correct, idiomatic Latty usage (props, tokens, a11y, framework gotchas)
argument-hint: [path or glob; defaults to uncommitted changes]
---

Review "$ARGUMENTS" (or the uncommitted diff if empty) for Latty correctness using the `latty-ui-reviewer` subagent.
Pass it the file list. Report findings grouped by severity (wrong/nonexistent API → a11y → token misuse → style),
each with file:line and the fix. Do not edit files unless the user asks.
