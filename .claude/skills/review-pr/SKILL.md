---
name: review-pr
description: Review a pull request or local diff against this project's rules (.claude/rules) for bugs, convention breaks, accessibility, performance and security. Use when the user says "review PR <n>", "review my changes", or pastes a PR URL. Review only — no edits, commits or comments unless asked.
---

# PR review

1. Load the change: `gh pr view <n> --json title,body,files,headRefOid` and `gh pr diff <n>`, or `git diff main...HEAD` for local work. Check CI with `gh pr checks <n>`.
2. For each changed path, read the matching `.claude/rules/*.md` and enough surrounding code to judge it.
3. Look for, in order:
   - Correctness: wrong logic, unhandled null/undefined from APIs, missing `enabled`, stale closures, missing effect cleanup, race conditions, retried writes.
   - Security: tokens outside SecureStore, secrets in `EXPO_PUBLIC_*`, PII in logs/analytics, unvalidated deep-link input.
   - Conventions: raw RN primitives, hardcoded colors/strings/sizes, logic in screens, API calls outside services, missing skeleton/ApiRequestBoundary, missing translations in a locale, analytics not via the feature class.
   - Accessibility and performance per the rules.
   - Tests: changed logic without tests; bug fixes without a regression test.
4. Verify each finding against the actual code. Drop anything speculative.
5. Report: one line per finding — `path:line — severity — problem — fix`. Severity: blocker / should-fix / nit (nits only if few). End with a one-line verdict.
6. Post to GitHub only if the user asks.
