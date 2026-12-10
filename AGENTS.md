# AGENTS.md

react-wiz-bootstrap3-renderer: a Bootstrap 3 renderer for `react-wiz` (style-free React wizard). It draws the wizard with react-bootstrap 0.x
(`Grid`, `Nav`/`NavItem` pills, `Button` bar). Exports `createRenderer(options)` and a default renderer. Published on npm (0.4.0 in `package.json`).

## Layout

- `src/index.jsx` the whole renderer. `test/renderer.test.jsx` Vitest tests that render a real react-wiz `Wizard` with it (server-side rendering).
- `dist-es6/` (ES modules, `module`) and `dist-modules/` (CommonJS, `main`) are Babel output: git-ignored, published through `files`.
- `.github/workflows/` CI (`ci.yml`) and CodeQL (`codeql.yml`). `docs/adr/` decisions.

## Commands

- `npm ci` install (Node >= 22; npm version pinned in `packageManager`)
- `npm run check` lint + prettier check + tests + build (what CI runs, and `prepublishOnly`)
- `npm run lint`, `npm run format` / `format:check`, `npm test`, `npm run build`

## Conventions

- Every `devDependencies` entry is an exact version. Do not add `^`, `~` or `*`. `.npmrc` sets `save-exact`.
  `peerDependencies` (`react`, `react-bootstrap`, `react-wiz`) are compatibility ranges on purpose.
- Dev pins are deliberate: React 16.14.0, react-bootstrap 0.33.1 (last Bootstrap 3 line), react-wiz 0.4.3. The `overrides` entry in
  `package.json` only lets the dev install of react-wiz use React 16.
- `.npmrc` has `ignore-scripts=true`: no dependency lifecycle scripts run. Also `min-release-age=3`, `engine-strict=true`, `audit-level=high`.
- GitHub Actions are pinned by full commit SHA with a `# vX.Y.Z` comment.
- Dependabot commits start with the `⬆️` prefix; it ignores major bumps of `eslint`, `@eslint/js`, `react`, `react-dom` and `react-bootstrap`.

## Do not

- Loosen pins, change the package manager (npm stays), or commit secrets or build output.
- Bump React, react-dom or react-bootstrap majors, or move to Bootstrap 4+, without a new ADR.
- Run `npm publish`, tag, or add publish/deploy steps; releases are the owner's call.
