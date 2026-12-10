# Architecture decision records

Short records of decisions that shape this repo. Format (MADR-lite): Title, Status, Context, Decision, Consequences.

| ADR                                                 | Title                                                  |
| --------------------------------------------------- | ------------------------------------------------------ |
| [0001](./0001-exact-pins-and-npm-hardening.md)      | Pin every dependency exactly and harden npm            |
| [0002](./0002-replace-the-boilerplate-toolchain.md) | Replace the survivejs boilerplate toolchain            |
| [0003](./0003-stay-on-bootstrap-3-and-react-16.md)  | Stay on Bootstrap 3, react-bootstrap 0.33 and React 16 |
| [0004](./0004-ci-and-security-scanning.md)          | CI, CodeQL, dependency review and SHA-pinned actions   |

## Adding one

Copy the last file, use the next number and a short kebab-case name, set `Status` (`Proposed`, `Accepted`, `Superseded by NNNN`),
date it, and add a row above. Do not rewrite an accepted ADR; write a new one that supersedes it.
