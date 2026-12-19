---
paths:
  - '**/*.tsx'
---

# Components and UI primitives

Use the shared primitives from `@/components/ui`. ESLint blocks `Text`, `TouchableOpacity`, `TouchableHighlight` and RN `Image`.

| Need            | Use                                                                                                 |
| --------------- | --------------------------------------------------------------------------------------------------- |
| layout          | `AppView` (`row`, `center`, `gap="md"`, `px="lg"`)                                                  |
| text            | `AppText variant="h1…caption" color="textSecondary"`                                                |
| tap target      | `AppPressable` (role, hitSlop, spring feedback)                                                     |
| button          | `AppButton` (`primary`/`secondary`/`ghost`/`danger`, `loading`) — never a custom button             |
| text field      | `AppTextInput` (label + error), `AppSearchBar`, `AppOtpInput`                                       |
| choice          | `AppCheckbox`, `AppSwitch`, `AppSegmentedControl`, `AppChip`                                        |
| screen root     | `AppScreen` (safe area, scroll, keyboard)                                                           |
| header          | native stack header; `AppHeader` only when the native one is hidden                                 |
| image           | `AppImage` (expo-image, cache, fallback)                                                            |
| icon            | `AppIcon` (Ionicons + theme color)                                                                  |
| rows / surfaces | `AppListItem`, `AppCard`, `AppDivider`, `AppAvatar`, `AppBadge`                                     |
| sheet           | `AppBottomSheet` + `ref.present()`                                                                  |
| loading         | per-screen skeleton from `Skeleton`; `AppLoader` only inline; `LoadingOverlay` for blocking submits |
| empty / error   | `EmptyState`; `ApiRequestBoundary` / `ApiRequestFailure`                                            |
| feedback        | `toast.success/error/info()`, `await dialog.confirm({...})` from `@/components/feedback`            |

Rules:

- Props get an `I<Name>Props` interface. Export the component as a named `const`.
- Lists: `FlatList` (or FlashList if added) with `keyExtractor`; memoise row components with `memo` and pass stable callbacks.
- No business logic or API calls in components. Read from the hook.
- New shared primitives go in `src/components/ui`, get exported from its `index.ts`, get a test, and get a section in the dev Component Gallery (`src/modules/dev`).
