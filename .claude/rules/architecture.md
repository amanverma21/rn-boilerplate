# Architecture (always loaded)

Layers, top to bottom. A layer may import only from layers below it.

```
app/ navigation/        composition: providers, navigators
modules/<feature>/      features (screens, components, hooks, services, models, analytics, utils)
components/ hooks/ stores/   shared UI, shared hooks, global client state
theme/ core/ config/ utils/  framework: api, query, storage, analytics, i18n, logger
```

- `core/`, `theme/`, `utils/`, `config/` never import from `modules/`, `navigation/` or `app/`.
- A module never imports another module's `components/`, `hooks/` or `screens/`. Shared code moves down to `components/`, `hooks/` or `core/`. Importing another module's `services/` or `analytics/` is allowed when the feature genuinely depends on it (e.g. settings → auth logout).
- Import with `@/…` across folders, relative paths within a module.
- One concern per file. No barrel files inside modules; `components/ui`, `components/common`, `components/feedback`, `core/api`, `core/storage` and `theme` have one `index.ts` each.

Before finishing any change: `yarn validate` (typecheck, lint with 0 warnings, format check, tests).
