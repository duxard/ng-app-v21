# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start              # Dev server (http://localhost:4200)
npm run build          # Production build
npm run watch          # Watch mode (dev build)
npm test               # Run unit tests with Vitest
npm run serve:ssr:ng-app-v21  # Serve SSR production build
```

No lint script is configured. Prettier is used for formatting (`.prettierrc`: 100-char line width, single quotes, Angular HTML parser).

To run a single test file:
```bash
npx vitest run src/app/app.spec.ts
```

## Architecture

**Angular v21 SSR app** using standalone components (no NgModules), Signals for state, and Express.js for the server.

### Bootstrap flow

- **Browser:** `src/main.ts` → `bootstrapApplication(App, appConfig)`
- **Server:** `src/main.server.ts` → `src/server.ts` (Express + `AngularNodeAppEngine`)
- `app.config.ts` — client providers (`provideRouter`, `provideClientHydration(withEventReplay())`, `provideBrowserGlobalErrorListeners`)
- `app.config.server.ts` — merges client config with `provideServerRendering()`

### Routing

- `app.routes.ts` — client routes (currently empty, add feature routes here)
- `app.routes.server.ts` — defines `RenderMode.Prerender` for `**` (all routes prerendered at build time)

### Rendering modes

The app uses Angular's **prerender** mode (static generation at build time) with **client-side hydration** and event replay. To change a route to SSR or CSR, modify `app.routes.server.ts`.

### State management

Uses **Angular Signals** — no NgRx or other external state library is present. RxJS is available for async operations.

### TypeScript

Strict mode is fully enabled (`strict`, `strictInjectionParameters`, `strictTemplates`). Target is ES2022, `module: "preserve"` (native ESM).

### Testing

Vitest with `jsdom` environment (see `tsconfig.spec.json`). Test globals are enabled — no need to import `describe`, `it`, `expect`.
