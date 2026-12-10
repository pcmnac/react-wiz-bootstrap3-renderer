# react-wiz-bootstrap3-renderer

A [Bootstrap 3](https://getbootstrap.com/docs/3.4/) renderer for [react-wiz](https://github.com/pcmnac/react-wiz), the style-free React wizard component. It draws the wizard with react-bootstrap 0.x components (`Grid`, `Nav`/`NavItem` pills with number badges and status glyphicons, and a `Button` bar for previous/next/finish).

## Requirements

- Peer dependencies: `react-wiz` (`>= 0.3.0 < 0.5.0`), `react-bootstrap` (`>= 0.31.3 < 0.34.0`, the Bootstrap 3 line) and `react` (`>= 0.11.2 < 17`). The test suite runs against react-wiz 0.4.3, react-bootstrap 0.33.1 and React 16.14.
- The Bootstrap 3 CSS must be loaded by your app (this package ships no CSS).
- Node 22 or newer to develop or build this repository.

## Install

```sh
npm install react-wiz react-wiz-bootstrap3-renderer react-bootstrap@0.33.1 react@16
```

## Usage

```jsx
import Wizard from 'react-wiz';
import renderer, { createRenderer } from 'react-wiz-bootstrap3-renderer';

// Default options
<Wizard renderer={renderer} steps={steps} onFinish={onFinish} />;

// Custom options
const pt = createRenderer({
  bsTabStyle: 'tabs',
  justified: false,
  disableOnInvalid: false,
  labels: { prev: 'Voltar', next: 'Avançar', finish: 'Concluir' },
});
<Wizard renderer={pt} steps={steps} onFinish={onFinish} />;
```

| Option             | Default                                                | Meaning                                                             |
| ------------------ | ------------------------------------------------------ | ------------------------------------------------------------------- |
| `bsTabStyle`       | `'pills'`                                              | `bsStyle` of the tab `Nav` (`'pills'` or `'tabs'`).                 |
| `justified`        | `true`                                                 | Justified tab bar.                                                  |
| `disableOnInvalid` | `true`                                                 | Disable "next"/"finish" (and show status icons) on an invalid step. |
| `labels`           | `{ prev: 'Previous', next: 'Next', finish: 'Finish' }` | Button labels.                                                      |

See the [react-wiz README](https://github.com/pcmnac/react-wiz#readme) for the step definitions.

## Scripts

| Script                            | What it does                                                      |
| --------------------------------- | ----------------------------------------------------------------- |
| `npm run lint`                    | ESLint 9 (flat config) with the React plugin.                     |
| `npm run format` / `format:check` | Prettier, write or check.                                         |
| `npm test`                        | Vitest; renders a real react-wiz `Wizard` with this renderer.     |
| `npm run build`                   | Babel to `dist-es6/` (ES modules) and `dist-modules/` (CommonJS). |
| `npm run check`                   | lint, format check, tests and build. CI runs this.                |

## Project layout

- `src/index.jsx`: `createRenderer(options)` and the default export `createRenderer()`.
- `test/`: Vitest tests (server-side rendering, no browser needed). Output goes to `dist-es6/` and `dist-modules/` (git-ignored, published through `files`).
- `overrides` in `package.json` only lets the dev install of react-wiz 0.4.3 (whose old peer range stops below React 16) use React 16; it does not affect consumers.

## Supply-chain protections

- **No dependency install scripts.** `ignore-scripts=true` in `.npmrc`; nothing here needs one.
- **Exact versions, no ranges.** `save-exact=true`; every `devDependencies` entry is exact (`peerDependencies` are compatibility ranges). The lockfile is committed and CI installs with `npm ci`.
- **3-day quarantine.** `min-release-age=3` (days) in `.npmrc`: npm refuses versions published less than 3 days ago.
- **Engines enforced.** `engine-strict=true` with `"engines": {"node": ">=22.0.0"}`; `packageManager` pins the npm version.
- **GitHub Actions pinned by SHA** (`uses: owner/repo@<sha> # vX.Y.Z`), `contents: read` permissions, CodeQL and dependency review on pull requests.
- **Dependabot** (`.github/dependabot.yml`) bumps everything weekly with a 3-day cooldown.
- `npm audit` runs in CI and fails on high or critical advisories (`audit-level=high`).

## Documentation

[AGENTS.md](./AGENTS.md) (for coding agents), [docs/adr](./docs/adr/README.md) (decisions), [CONTRIBUTING.md](./CONTRIBUTING.md).

## Security

See [SECURITY.md](./SECURITY.md).

## License

MIT, see [LICENSE](./LICENSE).
