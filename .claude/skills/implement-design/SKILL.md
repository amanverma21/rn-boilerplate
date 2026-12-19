---
name: implement-design
description: Turn a design (Figma link, screenshot or description) into screens/components using the project's theme tokens and primitives, matching layout, states and both themes. Use when the user shares a design and asks to build it.
---

# Implementing a design

1. Gather: frames for every state (loading, empty, error, filled, long text), both themes if provided, and interaction notes. If a Figma tool is available, read the frames and exported assets; otherwise work from screenshots.
2. Map, don't copy: each design color → nearest semantic token in `src/theme/colors.ts` (add a token to both themes if truly new); spacing → `spacing` tokens; text → `AppText` variants; radii → `radius`. Never paste hex or pixel values.
3. Map elements to primitives (see `.claude/rules/components.md`). New reusable patterns → `new-component` skill.
4. Build the screen with the `new-screen` / `new-feature-module` skill; logic in hooks.
5. Assets: export icons as vector (`AppIcon` if an Ionicon fits, else SVG component); images as WebP at 2x/3x or remote URLs via `AppImage`.
6. Verify: compare side by side on a small (375pt) and large device, light and dark, large font scale. Cards grow with content; nothing clips.
