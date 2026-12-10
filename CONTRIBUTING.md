# Contributing

## Setup

Node.js >= 22 and npm (the exact npm version is in `packageManager`).

```sh
npm ci
npm run check   # lint, prettier check, tests and build: the same command CI runs
```

## Flow

1. Branch from an up-to-date `main`.
2. Make the change, with a test when it changes behavior. Run `npm run check`.
3. Open a pull request to `main`. CI runs `check`, `npm audit`, CodeQL and dependency review. Do not push to `main` directly.

## Commits

Short imperative subject. Dependabot uses the `⬆️` prefix for dependency bumps.

## Dependencies

- Exact versions only (`save-exact=true` in `.npmrc`); no `^` or `~`. Peer dependencies stay ranges.
- Install scripts are disabled (`ignore-scripts=true`). A dependency that needs one should be raised in the PR first.
- GitHub Actions are pinned by commit SHA with a version comment.
- The lockfile is `package-lock.json`; keep using npm.

## Security

Report vulnerabilities privately as described in [SECURITY.md](./SECURITY.md), not in public issues.

See also [AGENTS.md](./AGENTS.md) and the decisions in [docs/adr](./docs/adr/README.md).
