# 0003: Stay on Bootstrap 3, react-bootstrap 0.33 and React 16

- Status: Accepted
- Date: 2026-12-09

## Context

This package renders with react-bootstrap 0.x, the Bootstrap 3 line. Newer react-bootstrap majors target Bootstrap 5, a different markup.
react-wiz 0.4.3 (the version on npm) has a peer range that stops below React 16 (PR #1).

## Decision

- Dev pins: React 16.14.0, react-bootstrap 0.33.1 (last Bootstrap 3 line), react-wiz 0.4.3. An `overrides` entry lets the dev install of
  react-wiz use React 16; it does not affect consumers.
- `peerDependencies`: `react >= 0.11.2 < 17`, `react-bootstrap >=0.31.3 <0.34.0`, `react-wiz >=0.3.0 <0.5.0` (widened from the old ranges;
  `lodash` and `rxjs` peers removed because they were never imported).
- Dependabot ignores major bumps of `react`, `react-dom` and `react-bootstrap`.
- No version bump was made; the version choice stays with the owner.

## Consequences

- Only the versions the tests run against are verified. react-bootstrap 0.31.x/0.32.x, react-wiz 0.3.x and React before 16 are in the
  ranges but were not tested.
- Supporting Bootstrap 4+ or React 17+ would need a different renderer or a new ADR.
