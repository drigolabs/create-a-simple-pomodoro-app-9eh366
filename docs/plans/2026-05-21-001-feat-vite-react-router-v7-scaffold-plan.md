---
title: "feat: Minimal Vite + React Router v7 framework-mode scaffold"
type: feat
status: completed
date: 2026-05-21
deepened: 2026-05-21
---

# feat: Minimal Vite + React Router v7 framework-mode scaffold

## Summary

Author a minimal, reusable starter repository: React Router v7 in framework mode (SSR enabled, `@react-router/serve` runtime) on Vite 8 and TypeScript, with pnpm as the target package manager, plain CSS for styling, ESLint flat config + Prettier for lint/format, and Vitest + React Testing Library for tests. The repo's purpose is to be cloned by downstream web-application projects — the plan optimizes for a clean rename and a small first commit, not for showcasing features.

---

## Problem Frame

The repository is currently empty. Other projects in this workspace need a consistent starting point for new React-based web apps, and existing community templates (e.g., `remix-run/react-router-templates/default`) bundle Tailwind, Docker, and brand assets that downstream consumers immediately have to remove. A bespoke scaffold pinned to the team's tooling choices (pnpm, plain CSS, Vitest+RTL, ESLint flat) eliminates that delete-first ritual.

---

## Requirements

- R1. Repo boots a React Router v7 framework-mode app with SSR on `pnpm dev` and produces a deployable build on `pnpm build`.
- R2. Authored in TypeScript with strict mode and the canonical RR v7 typegen wiring.
- R3. Targets pnpm as the package manager; non-pnpm installs are blocked.
- R4. Styling baseline is plain CSS only (no Tailwind, no CSS-in-JS dependency).
- R5. Ships ESLint (flat config) + Prettier with non-conflicting integration.
- R6. Ships Vitest + React Testing Library with a working sample test.
- R7. Engines require Node 22 LTS or newer (tested baseline is Node 22 LTS; newer majors permitted).
- R8. README addresses the downstream consumer: prerequisites, scripts, project structure, and an explicit rename checklist.
- R9. No bundled author identity, no demo content beyond a single index route, no kitchen-sink dependencies (no state lib, form lib, UI kit, icon pack, analytics, i18n, Husky/lint-staged, Docker, CI).

---

## Scope Boundaries

- No SSR adapters beyond the default `@react-router/serve` Node runtime (no Cloudflare, Vercel, Deno).
- No authentication, session, database, or ORM scaffolding.
- No state management, data-fetching, form, or UI component library.
- No Storybook, Playwright/E2E, or visual regression tooling.
- No GitHub Actions workflow, Dockerfile, `.env.example`, or deployment manifest.
- No Husky / lint-staged pre-commit hooks.
- No nested routing or data-loader demos beyond a single index route.

### Deferred to Follow-Up Work

- Optional CI workflow (lint + typecheck + test + build) — separate follow-up if the team later decides scaffold-level CI is wanted.
- Optional `.env.example` and runtime config conventions — defer until a downstream consumer surfaces a real need.

---

## Context & Research

### Relevant Code and Patterns

- The repo is empty; the authoritative pattern reference is `remix-run/react-router-templates/default` (upstream RR v7 template). The plan mirrors its conventions and removes Tailwind/Docker/brand assets.

### Institutional Learnings

- None — `docs/solutions/` does not yet exist in this repo.

### External References

- [React Router default template (configs and package.json pins)](https://github.com/remix-run/react-router-templates/tree/main/default)
- [React Router — Installation](https://reactrouter.com/start/framework/installation)
- [React Router — Routing config](https://reactrouter.com/start/framework/routing)
- [React Router — Type Safety](https://reactrouter.com/explanation/type-safety)
- [React Router — `react-router.config.ts` API](https://reactrouter.com/api/framework-conventions/react-router.config.ts)
- [React Router — `root.tsx` API](https://reactrouter.com/api/framework-conventions/root.tsx)
- [pnpm `.npmrc` reference](https://pnpm.io/next/npmrc)
- [pnpm `packageManager` field](https://pnpm.io/package_json)
- [ESLint flat config — `extends` and `defineConfig`](https://eslint.org/blog/2025/03/flat-config-extends-define-config-global-ignores/)
- [typescript-eslint getting started](https://typescript-eslint.io/getting-started/)
- [Vitest + RTL setup for RR v7 (data-mode caveats)](https://dev.to/web-sujal/vitest-react-testing-library-for-remix-react-router-v7-with-typescript-a-complete-setup-guide-4pop)

---

## Key Technical Decisions

- **Pin to current stable majors (May 2026):** React Router `7.15.x`, React `19.2.x`, Vite `8.x`, TypeScript `5.9.x`. Rationale: matches upstream template head; avoids paper-cuts from pre-stable bumps.
- **Node engines: `">=22"` with Node 22 LTS as the tested baseline.** Rationale: Node 24 is Active LTS by May 2026 and Node 22 is in Maintenance — caret-pinning to `^22` plus `engine-strict=true` would hard-fail installs for any consumer on Node 24+, recreating the delete-first ritual the scaffold is meant to eliminate. The scaffold is tested against Node 22 LTS; newer majors are permitted, and consumers can tighten the range in their fork if they require a single Node line.
- **Server runtime: `@react-router/serve`** (not a custom Express/Hono server). Rationale: zero-config, official, the upstream default in 2026. Consumers who outgrow it can swap later.
- **Routes config: manual `app/routes.ts`** (not `@react-router/fs-routes`). Rationale: explicit, fewer moving parts, no extra dep; scaffold value is clarity, not magic.
- **Do not author `entry.client.tsx` / `entry.server.tsx`.** Rely on defaults supplied by `@react-router/dev`. Document `npx react-router reveal` as the escape hatch in README.
- **Separate `vitest.config.ts`** rather than a `test:` block in `vite.config.ts`. Rationale: the `@react-router/dev/vite` plugin is incompatible with Vitest; isolation keeps both configs simple.
- **Prefer Vite 8 native `resolve.tsconfigPaths: true`** instead of the legacy `vite-tsconfig-paths` plugin (one fewer dependency). **Fallback:** if the option is not exposed in the installed Vite version (verify against the Vite 8 release notes at implementation time), add `vite-tsconfig-paths` to devDependencies and use the plugin in `vite.config.ts`. This is load-bearing — every `~/*` import depends on it — so the fallback must be live, not aspirational.
- **Dev server defaults: `server.host: "0.0.0.0"` + `server.allowedHosts: true`.** Rationale: the scaffold is consumed inside live coding-agent environments (e.g., Kubernetes pod with the preview reached through a Service). Vite's default `localhost` bind is unreachable from such a Service, and Vite 5+'s DNS-rebinding guard rejects preview hostnames not in the default allowlist — producing a "Blocked request" page. Both settings are config-only (no CLI flag exists for `allowedHosts`). `allowedHosts: true` (allow any Host header) is the no-friction choice for the scaffold; downstream consumers running purely on a developer laptop can drop or tighten it. Documented in U8's customization notes.
- **ESLint flat config via `tseslint.config()`** with `eslint-config-prettier` **last**; no `eslint-plugin-prettier` (run Prettier as its own step). Rationale: standard 2026 composition; avoids the lint-as-format anti-pattern.
- **`globals: true` in Vitest** plus `"types": ["vitest/globals", "@testing-library/jest-dom"]` in tsconfig. Rationale: less per-file ceremony, dominant scaffold convention.
- **Block non-pnpm installs** with `preinstall: "npx only-allow pnpm"` and pin via `packageManager` (read by Corepack). Use a **concrete pinned version on the current pnpm 10 line** (e.g., `pnpm@10.7.3`). Corepack rejects ranges, so `pnpm@10.x.x` literal is invalid syntax — the placeholder elsewhere in this plan means "the latest concrete pnpm 10.x.y at implementation time," not a copy-paste value. Rationale: the user chose pnpm; protect downstream consumers from drift, but stay on the current stable major (pnpm 10 has been current since Jan 2025) so the lockfile doesn't immediately need migration.
- **Ship `.editorconfig`, `.gitattributes`, `.npmrc`, `.vscode/extensions.json`, `.vscode/settings.json`.** Rationale: portable conventions that hold even where Prettier doesn't (e.g., line endings, non-formatted files, recommended-extension nudges). All are minimal — no editor theme or font opinions.
- **Ship LICENSE as MIT with placeholder copyright** rather than omitting. Rationale: explicit and greppable; consumers can swap to their preferred license, but the scaffold itself isn't implicitly all-rights-reserved.
- **No bundled author identity in `package.json`.** Omit `author`, set `version: "0.0.0"`, `private: true`, generic `name`. Rationale: avoid the "delete the previous author's name" ritual.

---

## Open Questions

### Resolved During Planning

- Render mode (SSR vs SPA): SSR with Node server (user-confirmed).
- Styling: plain CSS only (user-confirmed).
- Package manager: pnpm with non-pnpm install blocked (user-confirmed).
- Routes mode: manual `routes.ts` over `fs-routes` (decided during planning — explicit fits the scaffold's clarity goal).
- LICENSE: include MIT placeholder rather than omit (decided during planning).

### Deferred to Implementation

- Exact `packageManager` value — resolve to a **concrete fully-pinned** version on the latest stable pnpm 10 line at the moment of implementation (e.g., `pnpm@10.7.3`). Corepack rejects ranges (`pnpm@10.x.x` literal is invalid).
- Exact lockfile commit step — `pnpm install` will generate `pnpm-lock.yaml`; verify it is committed.
- Sample favicon: ship a neutral placeholder or omit and let consumers add. Decide during U5 based on what `public/` requires for the dev server to not 404.

---

## Output Structure

The scaffold creates the following layout (top-level + `app/` only — generated artifacts like `node_modules/`, `build/`, and `.react-router/` are gitignored). The `docs/plans/` directory in this repo holds the scaffold's own internal planning artifacts and is **not** a consumer-facing deliverable; it is intentionally absent from the tree below and is removed as part of U8's rename checklist.

```
.
├── .editorconfig
├── .gitattributes
├── .gitignore
├── .npmrc
├── .prettierignore
├── .prettierrc
├── .vscode/
│   ├── extensions.json
│   └── settings.json
├── LICENSE
├── README.md
├── app/
│   ├── app.css
│   ├── root.tsx
│   ├── routes.ts
│   └── routes/
│       ├── home.test.tsx
│       └── home.tsx
├── eslint.config.mjs
├── package.json
├── pnpm-lock.yaml
├── public/
│   └── favicon.ico
├── react-router.config.ts
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

The tree is a scope declaration. The implementer may adjust placement if a better layout emerges (e.g., move the sample test under a `tests/` directory if convention demands); per-unit `**Files:**` sections remain authoritative.

---

## Implementation Units

### U1. Initialize `package.json` manifest

**Goal:** Establish the project manifest with pinned dependencies, scripts, engines, package-manager pin, and pnpm-only enforcement.

**Requirements:** R1, R2, R3, R7, R9

**Dependencies:** None

**Files:**

- Create: `package.json`

**Approach:**

- Set `name` to a generic scaffold name (e.g., `scaffold-react`), `version: "0.0.0"`, `private: true`, `type: "module"`. Omit `author`, `description` (leave empty string), `repository`.
- `engines`: `{ "node": ">=22" }`. Node 22 LTS is the tested baseline; the range allows consumers on newer Node majors (Node 24 Active LTS as of May 2026, etc.) to install without first relaxing engines. No `pnpm` entry (handled by `packageManager`).
- `packageManager`: a **concrete fully-pinned** pnpm 10 version (e.g., `pnpm@10.7.3`). Corepack rejects ranges, so do not write `pnpm@10.x.x` literally — resolve to the latest stable pnpm 10.x.y at implementation time.
- `scripts`: `dev` → `react-router dev`; `build` → `react-router build`; `start` → `react-router-serve ./build/server/index.js`; `typecheck` → `react-router typegen && tsc`; `lint` → `eslint .`; `format` → `prettier --write .`; `format:check` → `prettier --check .`; `test` → `vitest run`; `test:watch` → `vitest`; `preinstall` → `npx only-allow pnpm`.
- `dependencies`: `react ^19.2.x`, `react-dom ^19.2.x`, `react-router 7.15.x`, `@react-router/node 7.15.x`, `@react-router/serve 7.15.x`, `isbot ^5.x`.
- `devDependencies`: `@react-router/dev 7.15.x`, `vite ^8.x`, `typescript ^5.9.x`, `@types/node ^22`, `@types/react ^19.2.x`, `@types/react-dom ^19.2.x`, plus tooling deps added in U6/U7/U8 (note their addition there, but it is acceptable to add all devDependencies up front in this unit to allow a single `pnpm install` later).

**Patterns to follow:**

- `remix-run/react-router-templates/default/package.json` (linked in External References) — mirror its `dependencies` block; replace the `scripts` block with the expanded list above; drop Tailwind/Docker deps.

**Test scenarios:**

- Test expectation: none — pure manifest, no behavior to assert. Verification is covered below.

**Verification:**

- `pnpm install` succeeds without engine-mismatch errors on Node 22 LTS (the tested baseline). Spot-check on Node 24 LTS to confirm the `>=22` range accepts newer majors.
- Attempting `npm install` aborts via the `preinstall` script.
- `pnpm-lock.yaml` is generated and committed.

---

### U2. Repo hygiene and consumer ergonomics

**Goal:** Add the cross-cutting hygiene files that hold across editors, OSes, and downstream consumers.

**Requirements:** R3, R8, R9

**Dependencies:** None (independent of U1).

**Files:**

- Create: `.gitignore`, `.gitattributes`, `.editorconfig`, `.npmrc`, `LICENSE`
- Create: `.vscode/extensions.json`, `.vscode/settings.json`

**Approach:**

- `.gitignore`: standard Node + React Router framework-mode entries — `node_modules/`, `.DS_Store`, `.env`, `/.react-router/`, `/build/`, `coverage/`, `*.log`, `.vite/`, `.eslintcache`.
- `.gitattributes`: `* text=auto eol=lf`; mark `pnpm-lock.yaml -diff` to suppress noisy PR diffs; mark common binary types (`*.png binary`, `*.ico binary`).
- `.editorconfig`: `root = true`, `charset = utf-8`, `end_of_line = lf`, `indent_style = space`, `indent_size = 2`, `insert_final_newline = true`, `trim_trailing_whitespace = true`.
- `.npmrc`: `engine-strict=true`, `auto-install-peers=true`, `strict-peer-dependencies=false`.
- `LICENSE`: MIT body with `Copyright (c) <YEAR> <YOUR NAME>` placeholders — flagged in the README rename checklist.
- `.vscode/extensions.json`: recommend `dbaeumer.vscode-eslint`, `esbenp.prettier-vscode`, `EditorConfig.EditorConfig`, `vitest.explorer`.
- `.vscode/settings.json`: `editor.formatOnSave: true`, `editor.defaultFormatter: "esbenp.prettier-vscode"`, `editor.codeActionsOnSave: { "source.fixAll.eslint": "explicit" }`, `eslint.useFlatConfig: true`. Nothing more — no theme, font, or telemetry overrides.

**Patterns to follow:**

- Best-practices research notes (External References) for `.gitattributes`, `.editorconfig`, and `.vscode/` defaults.

**Test scenarios:**

- Test expectation: none — configuration files only. Verification is covered below.

**Verification:**

- `git check-ignore -v node_modules/foo build/foo .react-router/foo` returns ignore matches for each.
- `git check-attr -a pnpm-lock.yaml` shows `-diff`.
- `.vscode/settings.json` and `.vscode/extensions.json` parse as valid JSON.

---

### U3. TypeScript configuration

**Goal:** Author the strict tsconfig with the RR v7 typegen wiring and the `~/*` path alias.

**Requirements:** R1, R2

**Dependencies:** U1 (TypeScript dep installed).

**Files:**

- Create: `tsconfig.json`

**Approach:**

- Mirror the upstream RR v7 template tsconfig shape with strict mode on:
  - `include`: `["**/*", "**/.server/**/*", "**/.client/**/*", ".react-router/types/**/*"]`
  - `compilerOptions.rootDirs`: `[".", "./.react-router/types"]` — required for the `import type { Route } from "./+types/<file>"` sibling-import convention.
  - `paths`: `{ "~/*": ["./app/*"] }`
  - `types`: `["node", "vite/client", "vitest/globals", "@testing-library/jest-dom"]` (the latter two land alongside U7, but listing them here keeps tsconfig in one place).
  - `moduleResolution: "bundler"`, `jsx: "react-jsx"`, `target: "ES2022"`, `module: "ES2022"`, `verbatimModuleSyntax: true`, `noEmit: true`, `strict: true`, `skipLibCheck: true`, `esModuleInterop: true`, `resolveJsonModule: true`, `isolatedModules: true`.

**Patterns to follow:**

- Upstream `remix-run/react-router-templates/default/tsconfig.json`.

**Test scenarios:**

- Test expectation: none — config only. Verification below.

**Verification:**

- `pnpm typecheck` runs `react-router typegen && tsc` and exits 0 once U4, U5, and U7 land (until then `.react-router/types/` won't exist and the `vitest/globals` + `@testing-library/jest-dom` types listed in `tsconfig.json#types` won't resolve). U1 should front-load the testing devDependencies (see U1's note) so intermediate typecheck runs between U3 and U7 don't fail.

---

### U4. Vite + React Router framework wiring

**Goal:** Wire Vite, the `@react-router/dev/vite` plugin, and the RR config.

**Requirements:** R1

**Dependencies:** U1, U3.

**Files:**

- Create: `vite.config.ts`
- Create: `react-router.config.ts`

**Approach:**

- `vite.config.ts`: import `{ reactRouter }` from `@react-router/dev/vite`. Preferred shape: `defineConfig({ plugins: [reactRouter()], resolve: { tsconfigPaths: true }, server: { host: "0.0.0.0", allowedHosts: true } })`. **Verify** at implementation time that the installed Vite version actually exposes `resolve.tsconfigPaths` — Vite tolerates unknown `resolve` keys silently, so a missing option would not error but would break `~/*` resolution at build time. **Fallback if not supported:** add `vite-tsconfig-paths` to devDependencies (U1) and switch the config to `defineConfig({ plugins: [reactRouter(), tsconfigPaths()], server: { host: "0.0.0.0", allowedHosts: true } })`. Do not also add `@vitejs/plugin-react` — `@react-router/dev/vite` handles React.
- **Why the `server` block matters:** the scaffold is intended for consumers running inside a live coding-agent environment (Kubernetes pod, the preview reaches the dev server through a Service to port 3000/5173). A dev server bound to `127.0.0.1`/`localhost` is unreachable from the pod's network namespace, and Vite 5+'s DNS-rebinding guard rejects unknown `Host` headers (preview URLs like `<sid>.preview.127.0.0.1.nip.io` or `<sid>.preview.<domain>` are not in Vite's default allowlist, yielding a "Blocked request" page). `server.host: "0.0.0.0"` fixes the bind; `server.allowedHosts: true` fixes the Host-header guard. There is no CLI flag or env var for `allowedHosts` — config edit is the only path. Consumers who don't run inside such an environment can tighten or remove these settings; the README covers that in customization notes.
- `react-router.config.ts`: `export default { ssr: true } satisfies Config;` with the `Config` type imported from `@react-router/dev/config`. `ssr: true` is the default but stating it explicitly makes the scaffold's intent legible and gives consumers a single line to flip for SPA-mode.

**Patterns to follow:**

- Upstream `react-router-templates/default/vite.config.ts` and `react-router.config.ts`.

**Test scenarios:**

- Test expectation: none for the configs themselves. The configs are exercised by U5's dev/build verification.

**Verification:**

- After U5 lands: `pnpm build` produces `build/client/` and `build/server/` directories.
- `pnpm dev` starts without errors and binds to all interfaces. Confirm with `ss -tnlp 2>/dev/null || netstat -tnlp 2>/dev/null` — the listening row should show `0.0.0.0:5173` (or `*:5173`), not `127.0.0.1:5173` / `::1:5173`. A loopback bind means the `server.host` setting did not take effect.
- Hitting the dev server with an unfamiliar `Host` header (e.g., `curl -H "Host: foo.preview.127.0.0.1.nip.io" http://localhost:5173/`) returns the app, not Vite's "Blocked request" page — confirms `allowedHosts: true` is honored.

---

### U5. App shell, sample route, and plain CSS

**Goal:** Add the minimum app surface — root layout, route registry, one index route, and the global stylesheet.

**Requirements:** R1, R4, R9

**Dependencies:** U3, U4.

**Files:**

- Create: `app/root.tsx`
- Create: `app/routes.ts`
- Create: `app/routes/home.tsx`
- Create: `app/app.css`
- Create: `public/favicon.ico` (neutral 1x1 transparent ICO, or omit if the dev server tolerates a 404 — decide in implementation; the goal is no bundled brand asset).

**Approach:**

- `app/root.tsx`: export `Layout` (renders `<html>` with `<Meta />`, `<Links />`, `<Scripts />`, `<ScrollRestoration />`, and `<Outlet />` inside `<body>`); export default `App` returning `<Outlet />`. Ship `app.css` via the canonical RR v7 pattern: `import appStylesUrl from "./app.css?url"` and export `const links: Route.LinksFunction = () => [{ rel: "stylesheet", href: appStylesUrl }]`. Do **not** also add a side-effect `import "./app.css"` — Vite would then bundle the stylesheet twice (once injected, once via `<Links />`). Keep the markup unstyled beyond the single linked CSS — no logos, no hero text.
- `app/routes.ts`: `export default [index("routes/home.tsx")] satisfies RouteConfig;` using helpers from `@react-router/dev/routes`.
- `app/routes/home.tsx`: default export is a function component that renders a single `<main>` with an `<h1>` reading "Welcome" and a paragraph pointing at `README.md`. Set a `meta` export returning a title. Import the route's typegen sibling (`import type { Route } from "./+types/home"`) and type any loader/meta accordingly — even if the route has no loader, the import demonstrates the convention.
- `app/app.css`: a handful of CSS custom properties (`--color-text`, `--color-bg`, `--font-sans`) plus a `body` reset (font-family, background, padding). No utility classes, no design system.

**Patterns to follow:**

- Upstream `app/root.tsx` and `app/routes/home.tsx` from the RR v7 default template — strip Tailwind imports and the `Welcome` brand component down to plain CSS and a heading.

**Test scenarios:**

- Happy path: navigating to `/` in `pnpm dev` renders the `<h1>` reading "Welcome" (verified by U7's sample test once it lands). `<Meta />`/title behavior is verified manually at dev/build time, not in unit tests — `createRoutesStub` does not mount `root.tsx`'s `Layout` so the `<Meta />` host is absent under the stub.

**Verification:**

- `pnpm dev` serves `/` with status 200 and the expected `<h1>` is present in the SSR-rendered HTML (curl or browser).
- `pnpm build` succeeds; the resulting `build/server/index.js` can be started with `pnpm start` and responds at `/`.
- `pnpm typecheck` passes (typegen produces `.react-router/types/routes/+types/home.d.ts` and the route module's type import resolves).

---

### U6. ESLint flat config + Prettier

**Goal:** Lint with ESLint flat config (TypeScript + React + hooks + a11y) and format with Prettier; no overlap between the two.

**Requirements:** R5

**Dependencies:** U1 (deps installed), U3 (tsconfig in place — typescript-eslint resolves project references).

**Files:**

- Create: `eslint.config.mjs`
- Create: `.prettierrc`
- Create: `.prettierignore`

**Approach:**

- `eslint.config.mjs` composition using `tseslint.config()`:
  1. `@eslint/js` recommended.
  2. `typescript-eslint` recommended (typed rules optional — start without `parserOptions.project` to keep the scaffold fast; consumers can enable typed linting later).
  3. `eslint-plugin-react` flat recommended + `settings.react.version: "detect"` + `react/react-in-jsx-scope: "off"` (new JSX transform).
  4. `eslint-plugin-react-hooks` flat preset (v5+ ships one natively).
  5. `eslint-plugin-jsx-a11y` flat preset.
  6. `eslint-config-prettier` **last** — disables stylistic rules so Prettier owns formatting.
  - `ignores`: `["build/**", ".react-router/**", "node_modules/**", "coverage/**"]`.
- `.prettierrc` (JSON): `{ "semi": true, "singleQuote": false, "trailingComma": "all", "printWidth": 100 }`.
- `.prettierignore`: `build/`, `.react-router/`, `node_modules/`, `pnpm-lock.yaml`, `coverage/`.

**Patterns to follow:**

- ESLint flat-config guidance from the External References section (ESLint blog, typescript-eslint getting-started).

**Test scenarios:**

- Test expectation: none — lint and format rules don't have unit tests. The verification step covers the wiring.

**Verification:**

- `pnpm lint` exits 0 against the full repo as it stands at the end of U5.
- `pnpm format:check` exits 0.
- `pnpm format` rewrites no files when the repo is already formatted (idempotency check).

---

### U7. Vitest + React Testing Library setup with sample test

**Goal:** Add the testing infrastructure and one sample test that exercises the home route.

**Requirements:** R6

**Dependencies:** U1, U3, U5 (the sample test targets `home.tsx`).

**Files:**

- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Create: `app/routes/home.test.tsx`
- Modify: `package.json` (if testing devDependencies were not added in U1, add them here: `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`). Do not add `@testing-library/user-event` — no scaffold test scenario simulates interaction, and shipping it trains consumers to assume it's part of the required setup. Consumers can add it when a real interaction test needs it.

**Approach:**

- `vitest.config.ts`: standalone Vite config without the `reactRouter()` plugin (the plugin breaks Vitest). Manually re-create the `~/*` alias by pointing `resolve.alias` to `./app`. Test block: `{ globals: true, environment: "jsdom", setupFiles: ["./vitest.setup.ts"], include: ["app/**/*.{test,spec}.{ts,tsx}"] }`.
- `vitest.setup.ts`: `import "@testing-library/jest-dom/vitest"`; `import { afterEach } from "vitest"`; `import { cleanup } from "@testing-library/react"`; `afterEach(() => cleanup())`. The `/vitest` subpath import auto-extends `expect` — no manual `expect.extend(matchers)`.
- `app/routes/home.test.tsx`: import `createRoutesStub` from `react-router` and `render`/`screen` from `@testing-library/react`. Build a stub with the home route, render it at `/`, and assert the "Welcome" heading is in the document. Use `@testing-library/jest-dom` matchers (e.g., `toBeInTheDocument`).

**Patterns to follow:**

- Vitest + RR v7 caveats from External References — specifically the "use a separate vitest config" pattern and `createRoutesStub` for routed components.

**Execution note:** This unit has no behavioral subtlety justifying test-first; the sample test IS the deliverable here.

**Test scenarios:**

- Happy path: rendering the home route via `createRoutesStub` produces a heading with text "Welcome" (`screen.getByRole('heading', { name: /welcome/i })` is in the document).

Note: do **not** assert on `document.title` from a `meta` export here — `createRoutesStub` does not mount `root.tsx`'s `Layout`, so `<Meta />` is not rendered and the assertion would fail. `<Meta />`/title behavior is exercised at dev/build/start verification, not in unit tests.

**Verification:**

- `pnpm test` runs the sample suite and exits 0.
- `pnpm test:watch` enters watch mode without errors.
- `pnpm typecheck` continues to pass (vitest/globals and jest-dom types are picked up from tsconfig's `types` array).

---

### U8. README with rename checklist and scaffold documentation

**Goal:** Document the scaffold for downstream consumers — prerequisites, scripts, project shape, and an explicit rename checklist.

**Requirements:** R8, R9

**Dependencies:** U1 through U7 (the README describes them).

**Files:**

- Create: `README.md`

**Approach:** organize the README in this order (each section short — the scaffold is small):

1. **One-line description** identifying it as a template: "Minimal React Router v7 (framework mode, SSR) + Vite + TypeScript scaffold."
2. **Rename checklist** (first section after the description — most important for the consumer): `package.json#name`, `package.json#description`, `LICENSE` copyright placeholders, README itself (this list), delete `docs/plans/` (scaffold-internal planning artifacts, not consumer-facing), git history reset (`rm -rf .git && git init`), favicon if customized.
3. **Prerequisites:** Node 22 LTS or newer (scaffold is tested against Node 22 LTS; link `nvm`/`fnm`), Corepack-enabled pnpm (`corepack enable`).
4. **Getting started:** `pnpm install`, `pnpm dev` (mention `http://localhost:5173`).
5. **Scripts table:** dev, build, start, typecheck, lint, format, format:check, test, test:watch — each row pairs the command with what it does.
6. **Project structure:** prune the Output Structure tree to 12–15 visible lines, with one-line annotations on the non-obvious entries (`.react-router/` typegen, `~/*` alias).
7. **What's included / What's intentionally NOT included:** explicit philosophy statement listing the omissions (no state lib, no UI kit, no auth, no Docker, no CI) so consumers don't file "missing X" requests. Borrow language from this plan's Scope Boundaries.
8. **Customization notes:** how to flip `ssr: false` for SPA mode; how to reveal `entry.client.tsx` / `entry.server.tsx` via `npx react-router reveal`; pointer to `app/app.css` as the styling entry point; the **dev server defaults** (`server.host: "0.0.0.0"` and `server.allowedHosts: true`) and why they ship that way — the scaffold targets live coding-agent environments where the dev server is reached through a Kubernetes Service and the preview hostname is not in Vite's default allowlist. Consumers running only on a local laptop can tighten `allowedHosts` to an explicit array (e.g., `["localhost"]`) or remove the `server` block entirely; **do not** leave `allowedHosts: true` enabled if exposing the dev server on a shared network.
9. **License:** one line referencing `LICENSE`.

Omit: roadmap, contributing guidelines, code-of-conduct, CI badges for the scaffold itself, screenshots of the demo page.

**Patterns to follow:**

- Best-practices research README guidance (External References) — consumer-facing order, "rename checklist" section name, "what's intentionally not included" philosophy block.

**Test scenarios:**

- Test expectation: none — documentation. Verification is covered below.

**Verification:**

- Every script listed in the scripts table exists in `package.json` (cross-check by hand).
- Every file/directory mentioned in the project-structure tree actually exists.
- The rename checklist references real placeholders in real files (grep confirms `<YOUR NAME>` and `<YEAR>` in `LICENSE`, `0.0.0` in `package.json`).

---

## System-Wide Impact

- **Interaction graph:** All units interact via the `package.json` dependency manifest and the `tsconfig.json` `include`/`types` arrays. Ordering matters once: U1 + U3 + U4 must precede any unit that runs `pnpm typecheck` or `pnpm dev` for verification.
- **Error propagation:** SSR errors surface through the default `entry.server.tsx` provided by `@react-router/dev`. The scaffold does not customize error boundaries; downstream consumers add their own as needed.
- **State lifecycle risks:** None — no persistence, no migrations.
- **API surface parity:** N/A — no exported library API. The "API" here is the file/script surface consumers will fork: keep it small and stable.
- **Integration coverage:** The U7 sample test exercises only the U5 home route's default-export component through `createRoutesStub` — enough to prove the route module + RTL + Vitest wiring works. `<Meta />`, `<Links />`, and the rest of `root.tsx`'s `Layout` are intentionally outside unit-test scope (the stub does not mount `Layout`). Those surfaces are exercised by the dev/build/start verifications in U4–U5, which prove the full Vite + RR plugin + serve runtime end-to-end.
- **Unchanged invariants:** N/A — the repo starts empty.

---

## Risks & Dependencies

| Risk                                                                                                                                                              | Mitigation                                                                                                                                                |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Version drift: React Router 7.15.x or React 19.2.x ships a breaking change between plan-write and implementation.                                                 | Implement against the latest stable at the time of `pnpm install`; if the upstream template has moved, re-check it before pinning.                        |
| `@react-router/dev/vite` plugin incompatibility with Vitest causing confusing errors.                                                                             | Mitigated by U7's separate `vitest.config.ts` — explicitly avoids importing the plugin into the test config.                                              |
| Vite 8's `resolve.tsconfigPaths` option may not exist (or has a different shape) in the installed Vite version, silently breaking `~/*` resolution at build time. | U4 mandates verification at implementation time; documented fallback is to add `vite-tsconfig-paths` to devDependencies and use the plugin.               |
| pnpm version drift across consumer machines despite `packageManager` pin.                                                                                         | `engine-strict=true` plus the `packageManager` field plus the `preinstall: only-allow pnpm` guard. README documents `corepack enable`.                    |
| Consumers forget to rename `LICENSE` / `package.json#name` and ship the scaffold's placeholders to production.                                                    | README's Rename Checklist is the first section after the description; placeholders are deliberately greppable strings (`<YEAR>`, `<YOUR NAME>`, `0.0.0`). |
| Adding `entry.client.tsx` / `entry.server.tsx` later (post-scaffold) confuses consumers about which is canonical.                                                 | README documents `npx react-router reveal` as the explicit escape hatch; do not ship them in the scaffold.                                                |

---

## Documentation / Operational Notes

- The README itself is the scaffold's primary documentation surface; there is no separate site or runbook.
- Downstream consumers should reset git history (`rm -rf .git && git init`) so their commit log is theirs from day one. Documented in the rename checklist.
- No monitoring, rollout, or feature-flag considerations — the scaffold is a template, not a deployed service.

---

## Sources & References

- Related code: upstream [`remix-run/react-router-templates/default`](https://github.com/remix-run/react-router-templates/tree/main/default) (authoritative pattern reference).
- External docs:
  - [React Router framework-mode installation](https://reactrouter.com/start/framework/installation)
  - [React Router routing config](https://reactrouter.com/start/framework/routing)
  - [React Router type safety](https://reactrouter.com/explanation/type-safety)
  - [`react-router.config.ts` API](https://reactrouter.com/api/framework-conventions/react-router.config.ts)
  - [`root.tsx` API](https://reactrouter.com/api/framework-conventions/root.tsx)
  - [pnpm `.npmrc` reference](https://pnpm.io/next/npmrc)
  - [pnpm `packageManager` field](https://pnpm.io/package_json)
  - [ESLint flat config — `extends` and `defineConfig`](https://eslint.org/blog/2025/03/flat-config-extends-define-config-global-ignores/)
  - [typescript-eslint getting started](https://typescript-eslint.io/getting-started/)
  - [Vitest + RTL setup for RR v7](https://dev.to/web-sujal/vitest-react-testing-library-for-remix-react-router-v7-with-typescript-a-complete-setup-guide-4pop)
