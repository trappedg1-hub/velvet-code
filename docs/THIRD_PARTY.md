# Third-Party Software & Libraries

Per `ADDENDUM_v1.3.md` Section C & `ADDENDUM_v1.8_STUDIO.md` Compliance Mandate:
- Only permissive licenses (`MIT`, `Apache-2.0`, `BSD`, `ISC`, `CC0`/`Unlicense`) are permitted in the repository and game bundle.
- **Zero `GPL` / `AGPL` / unlicensed dependencies. Zero npm security vulnerabilities (`0` in `npm audit`).**

## Runtime Dependencies (Shipped in Browser Bundle)
| Package | Version | License | URL | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| *(None in Phase 0)* | — | — | — | Phase 0 shell uses pure TypeScript + DOM/CSS + HTML5 Canvas 2D (`16.27 KB` gzipped total bundle). Phase 0.5 will evaluate rendering/utility candidates. |

## Development & Build Dependencies (Not Shipped in Runtime Bundle)
| Package | Version | License | URL | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `@types/node` | `^26.6.12` | `MIT` | https://github.com/DefinitelyTyped/DefinitelyTyped | Node.js TypeScript definitions for Vite config & CLI scripts |
| `sharp` | `^0.35.6` | `Apache-2.0` | https://github.com/lovell/sharp | Build/CLI chroma-key cutout, despill, trim, WebP optimization & contact sheets |
| `typescript` | `^5.7.2` | `Apache-2.0` | https://github.com/microsoft/TypeScript | Static type checking & compiler |
| `vite` | `^8.4.5` | `MIT` | https://github.com/vitejs/vite | Dev server, HMR, and static bundle builder |
| `vitest` | `^5.1.2` | `MIT` | https://github.com/vitest-dev/vitest | Unit test runner for economy, save, manifest, fabric linter & i18n gates |
