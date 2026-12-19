---
name: new-component
description: Build a reusable UI component (shared primitive in src/components/ui or feature component) with theme tokens, accessibility, tests and a gallery entry. Use when the user asks for a new button/card/input/badge/any reusable UI piece.
---

# New component

Decide where it lives:

- Used by one feature → `src/modules/<feature>/components/<name>/<Name>.tsx`.
- Used (or clearly reusable) across features → `src/components/ui/<Name>.tsx`.

Check first: can an existing primitive (`AppCard`, `AppListItem`, `AppChip`, …) do this with props? Extend it instead of duplicating.

Build:

1. `I<Name>Props` interface; named `export const <Name>`.
2. Compose primitives (`AppView`, `AppText`, `AppPressable`, `AppIcon`); styles via `makeStyles` at the bottom; tokens only.
3. Accessibility: role, label, state, ≥44pt target.
4. Size to content; support long text and large font scale (`numberOfLines` where truncation is intended).
5. Stateful? Move state into `use<Name>.ts` next to it.
6. Shared primitive extras: export from `src/components/ui/index.ts`; add a section to `src/modules/dev/screens/ComponentGalleryScreen.tsx`; add tests in `src/components/ui/__tests__/` (render, interaction, a11y state); add it to the table in `.claude/rules/components.md`.
7. `yarn validate`. Check light + dark.
