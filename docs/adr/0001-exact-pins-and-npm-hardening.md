# 0001: Pin every dependency exactly and harden npm

- Status: Accepted
- Date: 2026-12-09

## Context

The repo dated from 2017-2018 with floating ranges. A new release of a dependency (or a malicious one) could change what gets installed.

## Decision

- All `devDependencies` are exact versions; `package-lock.json` is committed and CI uses `npm ci`. `peerDependencies` stay ranges.
- `.npmrc` sets `save-exact=true`, `ignore-scripts=true`, `engine-strict=true`, `audit-level=high` and `min-release-age=3`.
- `engines.node` is `>=22.0.0` and `packageManager` pins npm. npm stays the package manager.
- Dependabot moves the pins weekly with a 3-day cooldown (7 days for npm majors).

## Consequences

- Updates arrive as reviewable Dependabot PRs, not silently.
- No dependency install script runs; a package that needs one must be handled explicitly and documented.
- Versions younger than 3 days cannot be installed.
