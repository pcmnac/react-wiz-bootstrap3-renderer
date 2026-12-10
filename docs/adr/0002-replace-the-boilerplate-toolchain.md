# 0002: Replace the survivejs boilerplate toolchain

- Status: Accepted
- Date: 2026-12-09

## Context

The repo came from the survivejs react-component-boilerplate: Babel 6, Jest 21, ESLint 4, webpack 3, node-sass, a Catalog docs site, Travis,
bithound, and a `postinstall` script (`lib/post_install.js`) that ran `npm i` on consumers' machines, plus a `postpublish` gh-pages deploy (PR #1).

## Decision

Use Babel 8 (same two outputs as before: `dist-es6/` and `dist-modules/`, same `main`/`module` fields), Vitest 5, ESLint 9 flat config and
Prettier 3. Remove the boilerplate leftovers: Catalog, the postinstall and postpublish scripts, Travis, bithound, the placeholder test, the
`build-css` step (there are no `.scss` files), an unused import and the unused `lodash`/`rxjs` peers. `src/index.js` became `src/index.jsx`.
`prepublishOnly` runs `npm run check`.

## Consequences

- Consumers no longer get a `postinstall` side effect once a new version is published. The published 0.4.x of `react-wiz` still carries its own.
- The public API (`createRenderer(options)` and the default renderer) is unchanged.
- Tests render a real react-wiz `Wizard` through this renderer (markup, options, labels, `disableOnInvalid`, button wiring).
