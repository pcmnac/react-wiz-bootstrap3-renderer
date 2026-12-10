# 0004: CI, CodeQL, dependency review and SHA-pinned actions

- Status: Accepted
- Date: 2026-12-09

## Context

The old Travis setup was removed with the boilerplate. Supply-chain risk also exists in workflow actions, not only in npm packages.

## Decision

- `ci.yml` runs on push to `main` and on pull requests with `contents: read`: `npm ci`, `npm run check`, `npm audit` (Node 24).
- `codeql.yml` runs CodeQL on push to `main`, pull requests and weekly; a `dependency-review` job runs on pull requests.
- Every `uses:` is pinned by full commit SHA with a `# vX.Y.Z` comment; Dependabot bumps both.
- No publish or deploy job and no secrets in the workflows.

## Consequences

- Pull requests fail on lint, format, test, build, high advisories or risky new dependencies.
- Publishing to npm stays a manual step by the owner.
