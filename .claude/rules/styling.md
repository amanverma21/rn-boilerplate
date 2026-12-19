---
paths:
  - '**/*.tsx'
  - 'src/theme/**'
---

# Styling and theme

```tsx
const useStyles = makeStyles(({ colors, spacing, radius, typography }) =>
  StyleSheet.create({
    card: { padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.surface },
  })
);
// in the component: const styles = useStyles();
```

- Styles live at the bottom of the component file. No separate `.styles.ts`.
- Colors only from `theme.colors` (semantic names: `primary`, `surface`, `textSecondary`, `error`…). No hex or rgba outside `src/theme/colors.ts`. New color → add it to both `lightColors` and `darkColors`.
- Spacing and radius from tokens; type from `typography` via `AppText variant`. Raw numbers only for intrinsic sizes (icon/image dimensions, hit targets, hairlines).
- `normalize()` scales design pixels; tokens already use it — don't double-apply.
- Cards and rows size to content (padding + gap). No fixed heights on containers.
- Inline styles only for values computed at render (e.g. inset padding).
- Check every new screen in light and dark mode and with large text.
