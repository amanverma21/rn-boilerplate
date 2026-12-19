---
name: pr-conventions
description: Branch names, commit messages and pull request titles/descriptions for this repo. Use when committing, creating a branch, or opening/editing a PR.
---

# Branches, commits, PRs

- Branch: `<type>/<short-kebab-summary>` from `main`, e.g. `feat/order-history`. Never commit to `main` directly.
- Commits and PR titles: Conventional Commits — `type(scope): summary`, lowercase type, imperative, no trailing period, ≤ 72 chars.
  Types: `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `style`, `build`, `ci`, `chore`, `revert`. Breaking: `feat(auth)!: …`.
- Commit body (when not obvious): why, not what.
- PR description fills `.github/pull_request_template.md`: What, Why, How to test (concrete steps), checklist. Screenshots or a recording for UI changes, light and dark.
- Before pushing: `yarn validate`. Don't push or open a PR unless the user asked.
