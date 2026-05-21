# scaffold-react

Minimal React Router v7 (framework mode, SSR) + Vite + TypeScript scaffold. Clone, rename, ship.

## Use this template

Once you've cloned or copied this repo, update the following so it stops looking like the scaffold:

- [ ] `package.json` → set `name` and `description`
- [ ] `LICENSE` → replace `<YEAR>` and `<YOUR NAME>` (or swap MIT for the license you actually want)
- [ ] `README.md` → rewrite this section for your project
- [ ] `app/routes/home.tsx` → replace both the placeholder `<h1>` and the `meta` export's title (currently `"scaffold-react"`, which becomes the browser-tab title) with your real index route
- [ ] `app/app.css` → swap the placeholder custom properties for your design tokens
- [ ] `app/routes/home.test.tsx` → keep or replace; it's a wiring smoke test
- [ ] Delete `docs/plans/` — that's the scaffold's own internal planning artifacts, not yours
- [ ] Add a favicon to `public/favicon.ico` if you want one (the scaffold doesn't ship one, so the dev server 404s on `/favicon.ico` — harmless)
- [ ] Reset git history if you want a clean log: `rm -rf .git && git init`

## Prerequisites

- **Node.js 22 LTS, or 24 LTS / newer.** The scaffold is tested against Node 22 LTS. `engines.node` is `"^22 || >=24"` — it accepts Node 22.x and Node 24+, but **not** Node 23 (an EOL, non-LTS Current line). Use [nvm](https://github.com/nvm-sh/nvm) or [fnm](https://github.com/Schniz/fnm) to install.
- **pnpm via Corepack.** Run `corepack enable` once; pnpm will resolve to the exact version pinned in `packageManager`. Do not `npm install -g pnpm` — Corepack is the cleaner path.

## Getting started

```sh
pnpm install
pnpm dev
```

The dev server starts on `http://localhost:3000`. It binds to `0.0.0.0` so it's also reachable from other hosts on your network (intentional — see [Customization](#customization)). Port `3000` is pinned so a Kubernetes readinessProbe and Service/Ingress chain can target a predictable port; laptop-only consumers can change or drop `server.port` in `vite.config.ts`.

## Scripts

| Script              | What it does                                                                |
| ------------------- | --------------------------------------------------------------------------- |
| `pnpm dev`          | Start the React Router dev server with HMR                                  |
| `pnpm build`        | Production build: emits `build/client/` and `build/server/`                 |
| `pnpm start`        | Serve the production build via `@react-router/serve`                        |
| `pnpm typecheck`    | Run `react-router typegen` and then `tsc` (no emit; set in `tsconfig.json`) |
| `pnpm lint`         | Lint with ESLint (flat config)                                              |
| `pnpm format`       | Format every supported file with Prettier                                   |
| `pnpm format:check` | Verify formatting without writing                                           |
| `pnpm test`         | Run the Vitest suite once                                                   |
| `pnpm test:watch`   | Run Vitest in watch mode                                                    |

## Project structure

```
.
├── app/
│   ├── app.css                 # Global styles (linked from root.tsx)
│   ├── root.tsx                # Root layout + <Meta />, <Links />, <Scripts />
│   ├── routes.ts               # Manual route registry
│   └── routes/
│       ├── home.tsx            # Index route ("/")
│       └── home.test.tsx       # Sample Vitest + RTL test
├── eslint.config.mjs           # ESLint flat config
├── package.json
├── react-router.config.ts      # ssr: true (flip to false for SPA mode)
├── tsconfig.json               # rootDirs trick maps .react-router/types as siblings; ~/* → ./app
├── vite.config.ts              # reactRouter() plugin + 0.0.0.0:3000 bind + allowedHosts
└── vitest.config.ts            # Standalone Vite config (RR plugin is incompatible with Vitest)
```

`.react-router/` (typegen output) and `build/` are gitignored.

## What's included

- React Router v7 in **framework mode** with SSR via `@react-router/serve`
- Vite 8 + TypeScript 5.9 (strict)
- ESLint 9 flat config: `@eslint/js`, `typescript-eslint`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`, `eslint-config-prettier`
- Prettier 3
- Vitest 4 + React Testing Library + jsdom + `@testing-library/jest-dom`
- pnpm-only enforcement via a `preinstall` Node check on `npm_config_user_agent` (zero external deps), Corepack pin, `engine-strict`
- Editor hygiene: `.editorconfig`, `.gitattributes` (LF endings, suppressed lockfile diffs), `.vscode/extensions.json` + `.vscode/settings.json` (format-on-save + ESLint code actions)

## What's intentionally NOT included

This list is the scaffold's identity. Add only what your project actually needs.

- No state management library (no Redux, Zustand, Jotai, etc.)
- No data fetching library (no SWR, TanStack Query)
- No form library (no React Hook Form, Formik)
- No UI component library or icon pack
- No CSS framework (no Tailwind, no CSS-in-JS)
- No analytics, telemetry, or i18n
- No authentication, session, database, or ORM
- No Storybook, Playwright, or visual regression tooling
- No GitHub Actions workflow, Dockerfile, or `.env.example`
- No Husky / lint-staged pre-commit hooks
- No SSR adapters beyond `@react-router/serve` (no Cloudflare, Vercel, Deno)
- No nested routing or data-loader demos beyond the single index route

## Customization

**Switch to SPA mode (client-only render).** Edit `react-router.config.ts`:

```ts
export default { ssr: false } satisfies Config;
```

You can then deploy as static files; `pnpm start` no longer applies.

**Customize the SSR entry points.** The scaffold relies on the framework's default `entry.client.tsx` and `entry.server.tsx`. To eject and edit them, run:

```sh
pnpm exec react-router reveal
```

This writes the default entries into `app/`. From there you can add middleware, customize the streaming render, swap out `isbot`, etc.

**Styling.** `app/app.css` is the single global stylesheet. It is linked from `app/root.tsx` via the canonical `?url` + `links` export pattern — do not also add a side-effect `import "./app.css"` (Vite would bundle it twice). Add more stylesheets the same way, or import CSS modules inside route components.

**Dev server bind, port, and host header (important).** `vite.config.ts` ships with:

```ts
server: {
  host: "0.0.0.0",
  port: 3000,
  allowedHosts: true,
}
```

All three are intentional and target a Kubernetes-based coding-agent environment (the dev server is reached through a Service to a fixed pod port and a per-session Ingress with a hostname not in Vite's default allowlist):

- `host: "0.0.0.0"` makes the dev server reachable from outside the pod's loopback interface.
- `port: 3000` pins the listen port so the platform's Kubernetes readinessProbe and Service/Ingress can target a known port (Vite's default `5173` would never become Ready).
- `allowedHosts: true` opts out of Vite 5+'s DNS-rebinding guard so unknown `Host` headers (e.g., `<session-id>.preview.<domain>`) reach your app instead of getting a "Blocked request" page.

If you run only on a developer laptop and want stricter defaults, tighten or drop the block:

```ts
server: {
  host: "localhost",        // or omit entirely
  port: 5173,               // or omit to use Vite's default
  allowedHosts: ["localhost"],
}
```

**Do not** leave `allowedHosts: true` enabled when binding the dev server on a shared network — it disables a real security guard.

**Adding deps with native bindings.** pnpm 10 blocks postinstall scripts of dependencies by default for security. `package.json` already allows `esbuild` (required by Vite). If you add a dep that ships a native binary — `lightningcss`, `sharp`, `@swc/core`, `better-sqlite3` — extend `pnpm.onlyBuiltDependencies` to include it, or run `pnpm approve-builds` interactively. Without this, the dep installs but its native binary doesn't build and you'll see a runtime "Cannot find native binding" error.

## License

MIT. See [`LICENSE`](./LICENSE) (consumer-replaceable placeholder).
