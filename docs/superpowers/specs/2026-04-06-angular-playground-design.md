# Angular v16–v21 Feature Playground — Design Spec

**Date:** 2026-04-06  
**Status:** Approved

---

## Overview

A routed playground section in the existing Angular v21 SSR app that demonstrates every major new feature introduced from Angular v16 through v21. Each feature gets its own self-contained demo component with a companion `README.md`. A shell component provides a nav sidebar with version-grouped links and a landing overview page.

---

## Routing Structure

```
/playground                         → PlaygroundComponent (lazy, shell with sidebar nav)
  (index)                           → PlaygroundHomeComponent (feature card grid)
  /signals                          → SignalsDemoComponent
  /destroy-ref                      → DestroyRefDemoComponent
  /control-flow                     → ControlFlowDemoComponent
  /defer                            → DeferDemoComponent
  /signal-inputs                    → SignalInputsDemoComponent
  /signal-outputs                   → SignalOutputsDemoComponent
  /signal-queries                   → SignalQueriesDemoComponent
  /model-signal                     → ModelSignalDemoComponent
  /let                              → LetDemoComponent
  /ng-content-fallback              → NgContentFallbackDemoComponent
  /linked-signal                    → LinkedSignalDemoComponent
  /resource                         → ResourceDemoComponent
```

The `/playground` route is lazy-loaded from `app.routes.ts` using `loadChildren` pointing to `playground.routes.ts`. That routes file defines `PlaygroundComponent` as the shell with all demo components as `children`, each lazy-loaded via `loadComponent`.

---

## Folder Structure

```
src/
  app/
    app.routes.ts                   ← add lazy /playground route
  components/
    playground/
      playground.component.ts       ← shell: sidebar nav + <router-outlet>
      playground.component.html
      playground.component.scss
      playground.routes.ts          ← child routes for all demos
      home/
        playground-home.component.ts
        playground-home.component.html
        playground-home.component.scss
      signals/
        signals-demo.component.ts
        signals-demo.component.html
        signals-demo.component.scss
        README.md
      destroy-ref/
        destroy-ref-demo.component.ts
        destroy-ref-demo.component.html
        destroy-ref-demo.component.scss
        README.md
      control-flow/
        control-flow-demo.component.ts
        control-flow-demo.component.html
        control-flow-demo.component.scss
        README.md
      defer/
        defer-demo.component.ts
        defer-demo.component.html
        defer-demo.component.scss
        README.md
      signal-inputs/
        signal-inputs-demo.component.ts
        signal-inputs-demo.component.html
        signal-inputs-demo.component.scss
        README.md
      signal-outputs/
        signal-outputs-demo.component.ts
        signal-outputs-demo.component.html
        signal-outputs-demo.component.scss
        README.md
      signal-queries/
        signal-queries-demo.component.ts
        signal-queries-demo.component.html
        signal-queries-demo.component.scss
        README.md
      model-signal/
        model-signal-demo.component.ts
        model-signal-demo.component.html
        model-signal-demo.component.scss
        README.md
      let/
        let-demo.component.ts
        let-demo.component.html
        let-demo.component.scss
        README.md
      ng-content-fallback/
        ng-content-fallback-demo.component.ts
        ng-content-fallback-demo.component.html
        ng-content-fallback-demo.component.scss
        README.md
      linked-signal/
        linked-signal-demo.component.ts
        linked-signal-demo.component.html
        linked-signal-demo.component.scss
        README.md
      resource/
        resource-demo.component.ts
        resource-demo.component.html
        resource-demo.component.scss
        README.md
```

---

## Components

### PlaygroundComponent (shell)

- Two-column layout: fixed left sidebar + scrollable right content area via `<router-outlet>`
- Sidebar nav groups links by version:
  - **v16** — Signals, DestroyRef
  - **v17** — Control Flow, @defer, Signal Inputs, Signal Outputs, Signal Queries, model()
  - **v18** — @let, ng-content fallback
  - **v19+** — linkedSignal, resource() + httpResource()
- Active link highlighted via `routerLinkActive`

### PlaygroundHomeComponent (landing)

- Grid of feature cards, one per demo
- Each card: feature name, Angular version badge, one-sentence description, "View demo →" link
- No README needed

### Feature Demo Components (12 total)

Each is a standalone component that demonstrates the feature with minimal but working code. Interactive where sensible (buttons, inputs). No external UI library — plain HTML + scoped SCSS.

| Route | Feature | Key APIs demonstrated |
|-------|---------|----------------------|
| `/signals` | Signals | `signal()`, `computed()`, `effect()` |
| `/destroy-ref` | DestroyRef | `DestroyRef`, `takeUntilDestroyed()` |
| `/control-flow` | Built-in control flow | `@if`, `@for`, `@switch`, `@empty` |
| `/defer` | @defer | `@defer`, `@loading`, `@error`, `@placeholder`, trigger conditions |
| `/signal-inputs` | Signal Inputs | `input()`, `input.required()` |
| `/signal-outputs` | Signal Outputs | `output()`, `outputFromObservable()` |
| `/signal-queries` | Signal Queries | `viewChild()`, `viewChildren()`, `contentChild()` |
| `/model-signal` | model() | `model()`, two-way binding with parent |
| `/let` | @let | `@let` template local variables |
| `/ng-content-fallback` | ng-content fallback | `<ng-content>` with fallback content |
| `/resource` | resource + httpResource | `resource()`, `httpResource()`, loading/error states |
| `/linked-signal` | linkedSignal | `linkedSignal()`, derived writable signal |

### README.md per demo

Each README covers:
1. **What it is** — the feature in one paragraph
2. **Before v16 (or relevant version)** — how you'd have done this before
3. **How to use it** — the key API surface
4. **This demo** — what the demo shows and how to interact with it

---

## Constraints

- No external UI libraries (Angular Material, PrimeNG, etc.)
- No NgModules — all standalone components
- Routing uses lazy loading for the playground shell
- SSR-compatible (no direct `document`/`window` access without `isPlatformBrowser` guard where needed)
- `resource()` demo uses a public mock API (jsonplaceholder.typicode.com) for realistic data fetching

---

## Out of Scope

- Zoneless change detection (requires app-level bootstrap change, not suitable for a demo component)
- Signal-based Forms (still experimental / not stable in v21)
- Tests for demo components
