---
paths:
  - '**/*.tsx'
---

# Accessibility

- Every pressable has `accessibilityRole` and an `accessibilityLabel` when its content isn't plain text. `AppPressable` defaults the role to `button`.
- State is exposed with `accessibilityState` (`disabled`, `selected`, `checked`, `busy`).
- Touch targets are at least 44×44pt (use `hitSlop` for small icons).
- Inputs have labels; errors use `accessibilityLiveRegion="polite"`.
- Decorative icons/images are hidden from screen readers; meaningful ones have labels.
- Screen titles use `accessibilityRole="header"`.
- Text respects font scaling (`AppText` caps at 1.4×); layouts must not clip at large sizes.
- Color is never the only signal; text contrast ≥ 4.5:1 in both themes.
