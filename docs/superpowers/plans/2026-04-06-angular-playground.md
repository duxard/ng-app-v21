# Angular v16–v21 Feature Playground Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a routed playground at `/playground` with a sidebar nav shell, a landing overview page, and 12 self-contained demo components covering every major Angular feature from v16 to v21.

**Architecture:** Lazy-loaded `/playground` route uses `loadChildren` → `playground.routes.ts` which defines `PlaygroundComponent` as the shell (sidebar + `<router-outlet>`) with all 12 demos as lazy-loaded children. No external UI libraries — plain Angular + scoped SCSS. The `resource()` demo requires `provideHttpClient` added to `app.config.ts`.

**Tech Stack:** Angular 21, standalone components, Signals, Angular Router, RxJS (for DestroyRef demo only), `@angular/core/rxjs-interop`, `@angular/common/http` (httpResource).

---

## File Map

**Modify:**
- `src/app/app.html` — add `<router-outlet>` and playground nav link
- `src/app/app.routes.ts` — add lazy `/playground` route
- `src/app/app.config.ts` — add `provideHttpClient(withFetch())`

**Create:**
- `src/components/playground/playground.routes.ts`
- `src/components/playground/playground.component.ts/html/scss`
- `src/components/playground/home/playground-home.component.ts/html/scss`
- `src/components/playground/signals/signals-demo.component.ts/html/scss` + `README.md`
- `src/components/playground/destroy-ref/destroy-ref-demo.component.ts/html/scss` + `README.md`
- `src/components/playground/control-flow/control-flow-demo.component.ts/html/scss` + `README.md`
- `src/components/playground/defer/defer-demo.component.ts/html/scss` + `defer-heavy.component.ts` + `README.md`
- `src/components/playground/signal-inputs/signal-inputs-demo.component.ts/html/scss` + `signal-input-child.component.ts` + `README.md`
- `src/components/playground/signal-outputs/signal-outputs-demo.component.ts/html/scss` + `signal-output-child.component.ts` + `README.md`
- `src/components/playground/signal-queries/signal-queries-demo.component.ts/html/scss` + `query-item.component.ts` + `README.md`
- `src/components/playground/model-signal/model-signal-demo.component.ts/html/scss` + `counter-input.component.ts` + `README.md`
- `src/components/playground/let/let-demo.component.ts/html/scss` + `README.md`
- `src/components/playground/ng-content-fallback/ng-content-fallback-demo.component.ts/html/scss` + `info-card.component.ts` + `README.md`
- `src/components/playground/linked-signal/linked-signal-demo.component.ts/html/scss` + `README.md`
- `src/components/playground/resource/resource-demo.component.ts/html/scss` + `README.md`

---

## Task 1: App wiring — routing skeleton + provideHttpClient

**Files:**
- Modify: `src/app/app.html`
- Modify: `src/app/app.routes.ts`
- Modify: `src/app/app.config.ts`
- Create: `src/components/playground/playground.routes.ts`

- [ ] **Step 1: Update `src/app/app.html`**

Replace the entire file with:

```html
<header class="app-header">
  <a routerLink="/">ng-app-v21</a>
  <nav>
    <a routerLink="/playground" routerLinkActive="active">Playground</a>
  </nav>
</header>

<main>
  <router-outlet />
</main>
```

- [ ] **Step 2: Update `src/app/app.ts`** — add `RouterLink` and `RouterLinkActive` to imports

```typescript
import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ng-app-v21');
}
```

- [ ] **Step 3: Add minimal styles to `src/app/app.scss`**

```scss
:host {
  display: block;
}

.app-header {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 0.75rem 1.5rem;
  background: #1a1a2e;
  color: #fff;

  a {
    color: #a0aec0;
    text-decoration: none;
    font-size: 0.9rem;

    &:first-child {
      font-weight: 600;
      font-size: 1rem;
      color: #fff;
    }

    &.active,
    &:hover {
      color: #63b3ed;
    }
  }
}

main {
  min-height: calc(100vh - 48px);
}
```

- [ ] **Step 4: Update `src/app/app.routes.ts`**

```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'playground',
    loadChildren: () =>
      import('../components/playground/playground.routes').then(
        (m) => m.PLAYGROUND_ROUTES
      ),
  },
];
```

- [ ] **Step 5: Update `src/app/app.config.ts`** — add `provideHttpClient`

```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
  ],
};
```

- [ ] **Step 6: Create `src/components/playground/playground.routes.ts`** (skeleton with all routes)

```typescript
import { Routes } from '@angular/router';
import { PlaygroundComponent } from './playground.component';

export const PLAYGROUND_ROUTES: Routes = [
  {
    path: '',
    component: PlaygroundComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./home/playground-home.component').then(
            (m) => m.PlaygroundHomeComponent
          ),
      },
      {
        path: 'signals',
        loadComponent: () =>
          import('./signals/signals-demo.component').then(
            (m) => m.SignalsDemoComponent
          ),
      },
      {
        path: 'destroy-ref',
        loadComponent: () =>
          import('./destroy-ref/destroy-ref-demo.component').then(
            (m) => m.DestroyRefDemoComponent
          ),
      },
      {
        path: 'control-flow',
        loadComponent: () =>
          import('./control-flow/control-flow-demo.component').then(
            (m) => m.ControlFlowDemoComponent
          ),
      },
      {
        path: 'defer',
        loadComponent: () =>
          import('./defer/defer-demo.component').then(
            (m) => m.DeferDemoComponent
          ),
      },
      {
        path: 'signal-inputs',
        loadComponent: () =>
          import('./signal-inputs/signal-inputs-demo.component').then(
            (m) => m.SignalInputsDemoComponent
          ),
      },
      {
        path: 'signal-outputs',
        loadComponent: () =>
          import('./signal-outputs/signal-outputs-demo.component').then(
            (m) => m.SignalOutputsDemoComponent
          ),
      },
      {
        path: 'signal-queries',
        loadComponent: () =>
          import('./signal-queries/signal-queries-demo.component').then(
            (m) => m.SignalQueriesDemoComponent
          ),
      },
      {
        path: 'model-signal',
        loadComponent: () =>
          import('./model-signal/model-signal-demo.component').then(
            (m) => m.ModelSignalDemoComponent
          ),
      },
      {
        path: 'let',
        loadComponent: () =>
          import('./let/let-demo.component').then((m) => m.LetDemoComponent),
      },
      {
        path: 'ng-content-fallback',
        loadComponent: () =>
          import('./ng-content-fallback/ng-content-fallback-demo.component').then(
            (m) => m.NgContentFallbackDemoComponent
          ),
      },
      {
        path: 'linked-signal',
        loadComponent: () =>
          import('./linked-signal/linked-signal-demo.component').then(
            (m) => m.LinkedSignalDemoComponent
          ),
      },
      {
        path: 'resource',
        loadComponent: () =>
          import('./resource/resource-demo.component').then(
            (m) => m.ResourceDemoComponent
          ),
      },
    ],
  },
];
```

- [ ] **Step 7: Verify build compiles**

Run: `npm run build 2>&1 | tail -20`
Expected: build succeeds (some "cannot find module" errors are fine until shell component is created in Task 2)

- [ ] **Step 8: Commit**

```bash
git add src/app/app.html src/app/app.ts src/app/app.scss src/app/app.routes.ts src/app/app.config.ts src/components/playground/playground.routes.ts
git commit -m "feat: wire up /playground lazy route and provideHttpClient"
```

---

## Task 2: PlaygroundComponent shell (sidebar nav + router-outlet)

**Files:**
- Create: `src/components/playground/playground.component.ts`
- Create: `src/components/playground/playground.component.html`
- Create: `src/components/playground/playground.component.scss`

- [ ] **Step 1: Create `playground.component.ts`**

```typescript
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  path: string;
  label: string;
}

interface NavGroup {
  version: string;
  items: NavItem[];
}

@Component({
  selector: 'app-playground',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './playground.component.html',
  styleUrl: './playground.component.scss',
})
export class PlaygroundComponent {
  readonly navGroups: NavGroup[] = [
    {
      version: 'v16',
      items: [
        { path: 'signals', label: 'Signals' },
        { path: 'destroy-ref', label: 'DestroyRef' },
      ],
    },
    {
      version: 'v17',
      items: [
        { path: 'control-flow', label: 'Control Flow' },
        { path: 'defer', label: '@defer' },
        { path: 'signal-inputs', label: 'Signal Inputs' },
        { path: 'signal-outputs', label: 'Signal Outputs' },
        { path: 'signal-queries', label: 'Signal Queries' },
        { path: 'model-signal', label: 'model()' },
      ],
    },
    {
      version: 'v18',
      items: [
        { path: 'let', label: '@let' },
        { path: 'ng-content-fallback', label: 'ng-content fallback' },
      ],
    },
    {
      version: 'v19+',
      items: [
        { path: 'linked-signal', label: 'linkedSignal' },
        { path: 'resource', label: 'resource()' },
      ],
    },
  ];
}
```

- [ ] **Step 2: Create `playground.component.html`**

```html
<div class="playground-layout">
  <aside class="sidebar">
    <a routerLink="/playground" class="sidebar-home" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
      ← Overview
    </a>

    @for (group of navGroups; track group.version) {
      <div class="nav-group">
        <span class="version-label">{{ group.version }}</span>
        @for (item of group.items; track item.path) {
          <a
            [routerLink]="item.path"
            routerLinkActive="active"
            class="nav-link"
          >{{ item.label }}</a>
        }
      </div>
    }
  </aside>

  <section class="content">
    <router-outlet />
  </section>
</div>
```

- [ ] **Step 3: Create `playground.component.scss`**

```scss
.playground-layout {
  display: flex;
  min-height: calc(100vh - 48px);
}

.sidebar {
  width: 200px;
  flex-shrink: 0;
  background: #f7fafc;
  border-right: 1px solid #e2e8f0;
  padding: 1rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;

  .sidebar-home {
    display: block;
    padding: 0.5rem 1rem;
    font-size: 0.85rem;
    color: #4a5568;
    text-decoration: none;
    margin-bottom: 0.5rem;

    &:hover,
    &.active {
      color: #2b6cb0;
    }
  }
}

.nav-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 0.5rem;
}

.version-label {
  padding: 0.25rem 1rem;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #a0aec0;
}

.nav-link {
  display: block;
  padding: 0.35rem 1rem 0.35rem 1.25rem;
  font-size: 0.875rem;
  color: #4a5568;
  text-decoration: none;
  border-left: 2px solid transparent;
  transition: all 0.15s;

  &:hover {
    color: #2b6cb0;
    background: #ebf8ff;
  }

  &.active {
    color: #2b6cb0;
    border-left-color: #3182ce;
    background: #ebf8ff;
    font-weight: 500;
  }
}

.content {
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/playground/playground.component.ts src/components/playground/playground.component.html src/components/playground/playground.component.scss
git commit -m "feat: add PlaygroundComponent shell with sidebar nav"
```

---

## Task 3: PlaygroundHomeComponent (landing overview cards)

**Files:**
- Create: `src/components/playground/home/playground-home.component.ts`
- Create: `src/components/playground/home/playground-home.component.html`
- Create: `src/components/playground/home/playground-home.component.scss`

- [ ] **Step 1: Create `playground-home.component.ts`**

```typescript
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface FeatureCard {
  path: string;
  label: string;
  version: string;
  description: string;
}

@Component({
  selector: 'app-playground-home',
  imports: [RouterLink],
  templateUrl: './playground-home.component.html',
  styleUrl: './playground-home.component.scss',
})
export class PlaygroundHomeComponent {
  readonly features: FeatureCard[] = [
    {
      path: 'signals',
      label: 'Signals',
      version: 'v16',
      description: 'Reactive state primitives: signal(), computed(), and effect().',
    },
    {
      path: 'destroy-ref',
      label: 'DestroyRef',
      version: 'v16',
      description: 'Lifecycle cleanup without implementing OnDestroy.',
    },
    {
      path: 'control-flow',
      label: 'Built-in Control Flow',
      version: 'v17',
      description: 'New @if, @for, @switch template syntax replacing *ngIf and *ngFor.',
    },
    {
      path: 'defer',
      label: '@defer',
      version: 'v17',
      description: 'Declarative lazy loading of template blocks with loading/error states.',
    },
    {
      path: 'signal-inputs',
      label: 'Signal Inputs',
      version: 'v17',
      description: 'Type-safe component inputs as signals using input() and input.required().',
    },
    {
      path: 'signal-outputs',
      label: 'Signal Outputs',
      version: 'v17',
      description: 'Component event emitters using output() instead of EventEmitter.',
    },
    {
      path: 'signal-queries',
      label: 'Signal Queries',
      version: 'v17',
      description: 'Template queries (viewChild, viewChildren) that return signals.',
    },
    {
      path: 'model-signal',
      label: 'model()',
      version: 'v17',
      description: 'Two-way signal binding for custom interactive components.',
    },
    {
      path: 'let',
      label: '@let',
      version: 'v18',
      description: 'Template local variables for storing computed values inline.',
    },
    {
      path: 'ng-content-fallback',
      label: 'ng-content fallback',
      version: 'v18',
      description: 'Default fallback content rendered when no content is projected.',
    },
    {
      path: 'linked-signal',
      label: 'linkedSignal',
      version: 'v19',
      description: 'Writable signal that automatically resets when a source signal changes.',
    },
    {
      path: 'resource',
      label: 'resource() + httpResource()',
      version: 'v19+',
      description: 'Built-in async data fetching with reactive loading and error states.',
    },
  ];
}
```

- [ ] **Step 2: Create `playground-home.component.html`**

```html
<div class="home">
  <h1>Angular v16–v21 Feature Playground</h1>
  <p class="subtitle">Select a feature to see a minimal working demo.</p>

  <div class="cards">
    @for (feature of features; track feature.path) {
      <a [routerLink]="feature.path" class="card">
        <span class="version-badge">{{ feature.version }}</span>
        <h2>{{ feature.label }}</h2>
        <p>{{ feature.description }}</p>
        <span class="cta">View demo →</span>
      </a>
    }
  </div>
</div>
```

- [ ] **Step 3: Create `playground-home.component.scss`**

```scss
.home {
  max-width: 900px;

  h1 {
    font-size: 1.75rem;
    font-weight: 700;
    color: #1a202c;
    margin: 0 0 0.5rem;
  }

  .subtitle {
    color: #718096;
    margin: 0 0 2rem;
  }
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1rem;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  background: #fff;
  transition: box-shadow 0.15s, border-color 0.15s;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    border-color: #90cdf4;
  }

  h2 {
    font-size: 1rem;
    font-weight: 600;
    color: #1a202c;
    margin: 0;
  }

  p {
    font-size: 0.85rem;
    color: #718096;
    margin: 0;
    flex: 1;
  }

  .cta {
    font-size: 0.8rem;
    color: #3182ce;
    font-weight: 500;
    margin-top: 0.25rem;
  }
}

.version-badge {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  background: #ebf8ff;
  color: #2b6cb0;
  width: fit-content;
}
```

- [ ] **Step 4: Start dev server and verify `/playground` loads the overview cards**

Run: `npm start`
Open: `http://localhost:4200/playground`
Expected: sidebar with version-grouped links, card grid showing all 12 features

- [ ] **Step 5: Commit**

```bash
git add src/components/playground/home/
git commit -m "feat: add playground home landing page with feature cards"
```

---

## Task 4: Signals demo

**Files:**
- Create: `src/components/playground/signals/signals-demo.component.ts`
- Create: `src/components/playground/signals/signals-demo.component.html`
- Create: `src/components/playground/signals/signals-demo.component.scss`
- Create: `src/components/playground/signals/README.md`

- [ ] **Step 1: Create `signals-demo.component.ts`**

```typescript
import { Component, signal, computed, effect } from '@angular/core';

@Component({
  selector: 'app-signals-demo',
  templateUrl: './signals-demo.component.html',
  styleUrl: './signals-demo.component.scss',
})
export class SignalsDemoComponent {
  count = signal(0);
  doubled = computed(() => this.count() * 2);
  effectLog = signal<string[]>([]);

  constructor() {
    effect(() => {
      const val = this.count();
      this.effectLog.update((log) => [
        `count → ${val} (doubled: ${val * 2})`,
        ...log.slice(0, 4),
      ]);
    });
  }

  increment() {
    this.count.update((v) => v + 1);
  }

  decrement() {
    this.count.update((v) => v - 1);
  }

  reset() {
    this.count.set(0);
  }
}
```

- [ ] **Step 2: Create `signals-demo.component.html`**

```html
<div class="demo">
  <h2>Signals</h2>

  <section class="section">
    <h3>signal() — writable reactive value</h3>
    <div class="controls">
      <button (click)="decrement()">−</button>
      <span class="value">{{ count() }}</span>
      <button (click)="increment()">+</button>
      <button (click)="reset()" class="secondary">Reset</button>
    </div>
  </section>

  <section class="section">
    <h3>computed() — derived value</h3>
    <p>count × 2 = <strong>{{ doubled() }}</strong></p>
  </section>

  <section class="section">
    <h3>effect() — side-effect log</h3>
    <p class="hint">Runs whenever <code>count</code> changes.</p>
    <ul class="log">
      @for (entry of effectLog(); track entry) {
        <li>{{ entry }}</li>
      } @empty {
        <li class="empty">No changes yet</li>
      }
    </ul>
  </section>
</div>
```

- [ ] **Step 3: Create `signals-demo.component.scss`**

```scss
.demo {
  max-width: 600px;

  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1a202c;
    margin: 0 0 1.5rem;
  }
}

.section {
  margin-bottom: 1.5rem;
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;

  h3 {
    font-size: 0.9rem;
    font-weight: 600;
    color: #4a5568;
    margin: 0 0 0.75rem;
    font-family: monospace;
  }
}

.controls {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.value {
  font-size: 2rem;
  font-weight: 700;
  min-width: 3rem;
  text-align: center;
  color: #2d3748;
}

button {
  padding: 0.4rem 0.9rem;
  border: 1px solid #cbd5e0;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
  font-size: 1rem;
  color: #2d3748;

  &:hover {
    background: #edf2f7;
  }

  &.secondary {
    font-size: 0.85rem;
    color: #718096;
  }
}

.hint {
  font-size: 0.8rem;
  color: #a0aec0;
  margin: 0 0 0.5rem;
}

.log {
  list-style: none;
  padding: 0;
  margin: 0;
  font-family: monospace;
  font-size: 0.85rem;

  li {
    padding: 0.2rem 0;
    color: #2d3748;

    &.empty {
      color: #a0aec0;
    }
  }
}

code {
  background: #edf2f7;
  padding: 0.1rem 0.3rem;
  border-radius: 3px;
  font-size: 0.85em;
}
```

- [ ] **Step 4: Create `signals/README.md`**

```markdown
# Signals (Angular v16)

## What it is

Signals are Angular's reactive state primitive. A signal holds a value and notifies consumers when that value changes. They replace the need for manual `ChangeDetectorRef.markForCheck()` calls and enable fine-grained reactivity without Zone.js.

There are three core APIs:
- `signal(initialValue)` — creates a writable signal
- `computed(() => expr)` — creates a read-only derived signal
- `effect(() => sideEffect)` — runs a function whenever its signal dependencies change

## Before v16

Before signals, component state was plain class properties. Change detection ran on every browser event (via Zone.js), checking the entire component tree. Derived values required manual recalculation or `ngOnChanges`. Side effects on state change required `ngOnChanges`, `ngDoCheck`, or subscribing to observables.

## Key API

```typescript
import { signal, computed, effect } from '@angular/core';

count = signal(0);               // WritableSignal<number>
doubled = computed(() => this.count() * 2); // Signal<number> (read-only)

constructor() {
  effect(() => {
    console.log('count is now', this.count()); // runs on every change
  });
}

this.count.set(5);               // set a new value
this.count.update(v => v + 1);  // update based on current value
this.count();                    // read the current value
```

## This demo

- **signal()**: The counter is a `signal(0)`. Buttons call `.update()` and `.set()`.
- **computed()**: `doubled` is a `computed()` that always reflects `count * 2` — no manual sync needed.
- **effect()**: Every time `count` changes, an `effect()` appends an entry to the log array.
```

- [ ] **Step 5: Verify in browser**

Navigate to `http://localhost:4200/playground/signals`
Expected: counter buttons work, doubled value updates, effect log grows with each click

- [ ] **Step 6: Commit**

```bash
git add src/components/playground/signals/
git commit -m "feat: add Signals demo (signal, computed, effect)"
```

---

## Task 5: DestroyRef demo

**Files:**
- Create: `src/components/playground/destroy-ref/destroy-ref-demo.component.ts`
- Create: `src/components/playground/destroy-ref/destroy-ref-demo.component.html`
- Create: `src/components/playground/destroy-ref/destroy-ref-demo.component.scss`
- Create: `src/components/playground/destroy-ref/README.md`

- [ ] **Step 1: Create `destroy-ref-demo.component.ts`**

```typescript
import { Component, OnInit, signal, inject, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';

@Component({
  selector: 'app-destroy-ref-demo',
  templateUrl: './destroy-ref-demo.component.html',
  styleUrl: './destroy-ref-demo.component.scss',
})
export class DestroyRefDemoComponent implements OnInit {
  readonly #destroyRef = inject(DestroyRef);

  ticks = signal(0);
  destroyMessages = signal<string[]>([]);

  constructor() {
    this.#destroyRef.onDestroy(() => {
      // This runs when the component is destroyed (e.g. navigating away).
      // We can't update signals here after destroy, so we just log to console.
      console.log('[DestroyRef] onDestroy callback fired — component destroyed');
    });
  }

  ngOnInit() {
    interval(1000)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe(() => this.ticks.update((v) => v + 1));
  }
}
```

- [ ] **Step 2: Create `destroy-ref-demo.component.html`**

```html
<div class="demo">
  <h2>DestroyRef</h2>

  <section class="section">
    <h3>takeUntilDestroyed(destroyRef)</h3>
    <p class="hint">
      An <code>interval(1000)</code> observable is active. It automatically unsubscribes when
      you navigate away from this page — no <code>ngOnDestroy</code> needed.
    </p>
    <div class="tick-display">
      <span class="tick-value">{{ ticks() }}</span>
      <span class="tick-label">ticks since mount</span>
    </div>
  </section>

  <section class="section">
    <h3>DestroyRef.onDestroy()</h3>
    <p class="hint">
      A callback registered via <code>inject(DestroyRef).onDestroy(fn)</code> fires when this
      component is destroyed. Navigate away and check the browser console to see it fire.
    </p>
    <code class="code-block">inject(DestroyRef).onDestroy(() =&gt; console.log('destroyed'))</code>
  </section>
</div>
```

- [ ] **Step 3: Create `destroy-ref-demo.component.scss`**

```scss
.demo {
  max-width: 600px;

  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1a202c;
    margin: 0 0 1.5rem;
  }
}

.section {
  margin-bottom: 1.5rem;
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;

  h3 {
    font-size: 0.9rem;
    font-weight: 600;
    color: #4a5568;
    margin: 0 0 0.75rem;
    font-family: monospace;
  }
}

.hint {
  font-size: 0.85rem;
  color: #718096;
  margin: 0 0 1rem;
}

.tick-display {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
}

.tick-value {
  font-size: 3rem;
  font-weight: 700;
  color: #3182ce;
  font-variant-numeric: tabular-nums;
}

.tick-label {
  font-size: 0.85rem;
  color: #a0aec0;
}

.code-block {
  display: block;
  background: #f7fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 0.75rem 1rem;
  font-size: 0.85rem;
  color: #2d3748;
}

code {
  background: #edf2f7;
  padding: 0.1rem 0.3rem;
  border-radius: 3px;
  font-size: 0.85em;
}
```

- [ ] **Step 4: Create `destroy-ref/README.md`**

```markdown
# DestroyRef (Angular v16)

## What it is

`DestroyRef` is an injectable token that represents the lifecycle of a component, directive, pipe, or service. You can register cleanup callbacks on it without implementing the `OnDestroy` interface.

Combined with `takeUntilDestroyed()` from `@angular/core/rxjs-interop`, it replaces the common pattern of a `Subject` + `takeUntil` for cleaning up RxJS subscriptions.

## Before v16

The classic pattern required a `Subject` and manual cleanup:

```typescript
private destroy$ = new Subject<void>();

ngOnInit() {
  interval(1000)
    .pipe(takeUntil(this.destroy$))
    .subscribe(...);
}

ngOnDestroy() {
  this.destroy$.next();
  this.destroy$.complete();
}
```

## Key API

```typescript
import { DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

// Inject in constructor or field initializer
readonly #destroyRef = inject(DestroyRef);

// Auto-unsubscribe any observable
interval(1000)
  .pipe(takeUntilDestroyed(this.#destroyRef))
  .subscribe(...);

// Register arbitrary cleanup
this.#destroyRef.onDestroy(() => {
  console.log('component destroyed');
});
```

`takeUntilDestroyed()` can also be called without arguments inside an injection context (constructor/field init), and it will infer the `DestroyRef` automatically.

## This demo

- The tick counter increments every second via `interval(1000).pipe(takeUntilDestroyed(...))`.
- Navigate away from this page and come back — the counter resets, proving the old subscription was cleaned up.
- An `onDestroy` callback logs to the console when you navigate away.
```

- [ ] **Step 5: Commit**

```bash
git add src/components/playground/destroy-ref/
git commit -m "feat: add DestroyRef demo (takeUntilDestroyed, onDestroy)"
```

---

## Task 6: Built-in Control Flow demo

**Files:**
- Create: `src/components/playground/control-flow/control-flow-demo.component.ts`
- Create: `src/components/playground/control-flow/control-flow-demo.component.html`
- Create: `src/components/playground/control-flow/control-flow-demo.component.scss`
- Create: `src/components/playground/control-flow/README.md`

- [ ] **Step 1: Create `control-flow-demo.component.ts`**

```typescript
import { Component, signal } from '@angular/core';

type Season = 'spring' | 'summer' | 'autumn' | 'winter';

@Component({
  selector: 'app-control-flow-demo',
  templateUrl: './control-flow-demo.component.html',
  styleUrl: './control-flow-demo.component.scss',
})
export class ControlFlowDemoComponent {
  showDetails = signal(false);
  items = signal(['Angular', 'React', 'Vue', 'Svelte']);
  season = signal<Season>('summer');

  readonly seasons: Season[] = ['spring', 'summer', 'autumn', 'winter'];

  toggleDetails() {
    this.showDetails.update((v) => !v);
  }

  addItem() {
    this.items.update((list) => [...list, `Item ${list.length + 1}`]);
  }

  clearItems() {
    this.items.set([]);
  }
}
```

- [ ] **Step 2: Create `control-flow-demo.component.html`**

```html
<div class="demo">
  <h2>Built-in Control Flow</h2>

  <!-- @if / @else -->
  <section class="section">
    <h3>@if / @else</h3>
    <button (click)="toggleDetails()">
      {{ showDetails() ? 'Hide' : 'Show' }} details
    </button>
    @if (showDetails()) {
      <div class="info-box">
        <strong>Details are visible.</strong>
        <p>@if replaces <code>*ngIf</code>. No directive import needed.</p>
      </div>
    } @else {
      <p class="hint">Details are hidden.</p>
    }
  </section>

  <!-- @for / @empty -->
  <section class="section">
    <h3>@for / @empty</h3>
    <div class="row">
      <button (click)="addItem()">Add item</button>
      <button (click)="clearItems()" class="secondary">Clear</button>
    </div>
    <ul class="item-list">
      @for (item of items(); track item; let i = $index) {
        <li><span class="index">{{ i + 1 }}</span> {{ item }}</li>
      } @empty {
        <li class="empty-state">No items — @empty renders when the list is empty.</li>
      }
    </ul>
  </section>

  <!-- @switch -->
  <section class="section">
    <h3>@switch</h3>
    <div class="row">
      @for (s of seasons; track s) {
        <button
          (click)="season.set(s)"
          [class.active]="season() === s"
        >{{ s }}</button>
      }
    </div>
    @switch (season()) {
      @case ('spring') { <p class="season">🌸 Spring — flowers bloom</p> }
      @case ('summer') { <p class="season">☀️ Summer — beach time</p> }
      @case ('autumn') { <p class="season">🍂 Autumn — leaves fall</p> }
      @default { <p class="season">❄️ Winter — stay warm</p> }
    }
  </section>
</div>
```

- [ ] **Step 3: Create `control-flow-demo.component.scss`**

```scss
.demo {
  max-width: 600px;

  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1a202c;
    margin: 0 0 1.5rem;
  }
}

.section {
  margin-bottom: 1.5rem;
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;

  h3 {
    font-size: 0.9rem;
    font-weight: 600;
    color: #4a5568;
    margin: 0 0 0.75rem;
    font-family: monospace;
  }
}

.row {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  flex-wrap: wrap;
}

button {
  padding: 0.4rem 0.9rem;
  border: 1px solid #cbd5e0;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
  font-size: 0.875rem;
  color: #2d3748;

  &:hover { background: #edf2f7; }
  &.active { background: #3182ce; color: #fff; border-color: #3182ce; }
  &.secondary { color: #718096; }
}

.info-box {
  margin-top: 0.75rem;
  padding: 0.75rem 1rem;
  background: #ebf8ff;
  border-radius: 6px;
  font-size: 0.875rem;

  p { margin: 0.25rem 0 0; color: #4a5568; }
}

.hint {
  font-size: 0.85rem;
  color: #a0aec0;
  margin: 0.5rem 0 0;
}

.item-list {
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    padding: 0.35rem 0;
    font-size: 0.875rem;
    border-bottom: 1px solid #f7fafc;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .empty-state {
    color: #a0aec0;
    font-style: italic;
    border: none;
  }
}

.index {
  font-size: 0.7rem;
  color: #a0aec0;
  min-width: 1.2rem;
}

.season {
  margin: 0.75rem 0 0;
  font-size: 1rem;
}

code {
  background: #edf2f7;
  padding: 0.1rem 0.3rem;
  border-radius: 3px;
  font-size: 0.85em;
}
```

- [ ] **Step 4: Create `control-flow/README.md`**

```markdown
# Built-in Control Flow (Angular v17)

## What it is

Angular v17 introduced a new template syntax for control flow that replaces structural directives (`*ngIf`, `*ngFor`, `*ngSwitch`). The new syntax is built into the compiler — no imports required.

Key directives replaced:

| Old (v15)            | New (v17+)          |
|----------------------|---------------------|
| `*ngIf="x"`          | `@if (x) { }`       |
| `*ngIf="x; else t"`  | `@if (x) { } @else { }` |
| `*ngFor="let i of l"` | `@for (i of l; track i) { }` |
| `*ngSwitch` + `*ngSwitchCase` | `@switch` + `@case` |

## Before v17

```html
<!-- Required CommonModule or NgIf import -->
<div *ngIf="show; else hidden">Visible</div>
<ng-template #hidden>Hidden</ng-template>

<li *ngFor="let item of items; trackBy: trackFn">{{ item }}</li>
```

## Key differences

- **`track` is required** in `@for` (replaces `trackBy`). Use the item itself (`track item`) or a unique field (`track item.id`).
- **`@empty`** is a new block that renders when a `@for` list is empty — no workaround needed.
- **`$index`, `$first`, `$last`, `$even`, `$odd`** are available as local variables inside `@for`.

## This demo

- **@if / @else**: Toggle button shows/hides a details box.
- **@for / @empty**: Add and clear items from a list; when empty, `@empty` renders a message.
- **@switch**: Season selector uses `@switch` + `@case` + `@default`.
```

- [ ] **Step 5: Commit**

```bash
git add src/components/playground/control-flow/
git commit -m "feat: add Control Flow demo (@if, @for, @switch, @empty)"
```

---

## Task 7: @defer demo

**Files:**
- Create: `src/components/playground/defer/defer-heavy.component.ts`
- Create: `src/components/playground/defer/defer-demo.component.ts`
- Create: `src/components/playground/defer/defer-demo.component.html`
- Create: `src/components/playground/defer/defer-demo.component.scss`
- Create: `src/components/playground/defer/README.md`

- [ ] **Step 1: Create `defer-heavy.component.ts`** (the lazily-loaded component)

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-defer-heavy',
  template: `
    <div class="heavy-box">
      <span class="icon">✅</span>
      <div>
        <strong>Heavy component loaded!</strong>
        <p>In a real app this would be a large, code-split chunk.</p>
      </div>
    </div>
  `,
  styles: [`
    .heavy-box {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      background: #f0fff4;
      border: 1px solid #9ae6b4;
      border-radius: 8px;
    }
    .icon { font-size: 1.5rem; }
    strong { color: #276749; display: block; }
    p { margin: 0.25rem 0 0; font-size: 0.85rem; color: #48bb78; }
  `],
})
export class DeferHeavyComponent {}
```

- [ ] **Step 2: Create `defer-demo.component.ts`**

```typescript
import { Component, signal } from '@angular/core';
import { DeferHeavyComponent } from './defer-heavy.component';

@Component({
  selector: 'app-defer-demo',
  imports: [DeferHeavyComponent],
  templateUrl: './defer-demo.component.html',
  styleUrl: './defer-demo.component.scss',
})
export class DeferDemoComponent {
  timerStarted = signal(false);

  startTimer() {
    this.timerStarted.set(true);
  }
}
```

- [ ] **Step 3: Create `defer-demo.component.html`**

```html
<div class="demo">
  <h2>@defer</h2>

  <!-- Trigger: on interaction -->
  <section class="section">
    <h3>on interaction(trigger)</h3>
    <p class="hint">Click the button below — the heavy component loads on first interaction.</p>

    <button #loadBtn>Click to load component</button>

    @defer (on interaction(loadBtn)) {
      <app-defer-heavy />
    } @loading (minimum 400ms) {
      <div class="state loading">⏳ Loading chunk…</div>
    } @placeholder {
      <div class="state placeholder">Component not loaded yet</div>
    } @error {
      <div class="state error">❌ Failed to load</div>
    }
  </section>

  <!-- Trigger: on timer -->
  <section class="section">
    <h3>on timer(3s)</h3>
    <p class="hint">
      This block defers for 3 seconds after the page renders.
      @if (!timerStarted()) {
        <strong>Waiting…</strong>
      }
    </p>

    @defer (on timer(3s)) {
      <div class="state success">⏱️ Loaded after 3s timer</div>
    } @loading (minimum 300ms) {
      <div class="state loading">⏳ Loading…</div>
    } @placeholder (minimum 100ms) {
      <div class="state placeholder" (click)="startTimer()">Deferred — waiting 3s</div>
    }
  </section>
</div>
```

- [ ] **Step 4: Create `defer-demo.component.scss`**

```scss
.demo {
  max-width: 600px;

  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1a202c;
    margin: 0 0 1.5rem;
  }
}

.section {
  margin-bottom: 1.5rem;
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;

  h3 {
    font-size: 0.9rem;
    font-weight: 600;
    color: #4a5568;
    margin: 0 0 0.75rem;
    font-family: monospace;
  }
}

.hint {
  font-size: 0.85rem;
  color: #718096;
  margin: 0 0 0.75rem;
}

button {
  padding: 0.5rem 1rem;
  border: 1px solid #cbd5e0;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
  font-size: 0.875rem;
  margin-bottom: 0.75rem;

  &:hover { background: #edf2f7; }
}

.state {
  padding: 0.75rem 1rem;
  border-radius: 6px;
  font-size: 0.875rem;
  margin-top: 0.5rem;

  &.placeholder { background: #f7fafc; color: #a0aec0; border: 1px dashed #cbd5e0; }
  &.loading { background: #fffbeb; color: #b7791f; border: 1px solid #fbd38d; }
  &.error { background: #fff5f5; color: #c53030; border: 1px solid #feb2b2; }
  &.success { background: #f0fff4; color: #276749; border: 1px solid #9ae6b4; }
}
```

- [ ] **Step 5: Create `defer/README.md`**

```markdown
# @defer (Angular v17)

## What it is

`@defer` is a template block that lazy-loads its content — both the component code and its dependencies — only when a trigger condition is met. It enables declarative code splitting without any manual `loadComponent` calls.

## Before v17

Lazy loading UI content required manual `ViewContainerRef.createComponent()` or separate routes with `loadComponent`. There was no way to defer a block within a template.

## Key API

```html
@defer (on <trigger>) {
  <!-- loaded lazily -->
  <app-heavy-component />
} @loading (minimum 300ms) {
  <!-- shown while the chunk is downloading -->
  <p>Loading…</p>
} @placeholder {
  <!-- shown before the trigger fires -->
  <p>Content not loaded yet</p>
} @error {
  <!-- shown if loading fails -->
  <p>Failed to load</p>
}
```

**Built-in triggers:**

| Trigger | When |
|---------|------|
| `on idle` | Browser is idle |
| `on viewport(ref)` | Element enters the viewport |
| `on interaction(ref)` | User clicks or focuses the element |
| `on hover(ref)` | User hovers over the element |
| `on timer(Xms)` | After X milliseconds |
| `when condition` | When an expression becomes truthy |

## This demo

- **on interaction(loadBtn)**: Click the button to trigger loading. The `@placeholder` shows before the click, `@loading` shows briefly while loading, then the component renders.
- **on timer(3s)**: Automatically loads 3 seconds after the component mounts. Watch the placeholder transition to the loaded state.
```

- [ ] **Step 6: Commit**

```bash
git add src/components/playground/defer/
git commit -m "feat: add @defer demo (interaction trigger, timer trigger)"
```

---

## Task 8: Signal Inputs demo

**Files:**
- Create: `src/components/playground/signal-inputs/signal-input-child.component.ts`
- Create: `src/components/playground/signal-inputs/signal-inputs-demo.component.ts`
- Create: `src/components/playground/signal-inputs/signal-inputs-demo.component.html`
- Create: `src/components/playground/signal-inputs/signal-inputs-demo.component.scss`
- Create: `src/components/playground/signal-inputs/README.md`

- [ ] **Step 1: Create `signal-input-child.component.ts`**

```typescript
import { Component, input, computed } from '@angular/core';

@Component({
  selector: 'app-signal-input-child',
  template: `
    <div class="child-box">
      <p><strong>name</strong> (optional, default "World"): <em>{{ name() }}</em></p>
      <p><strong>count</strong> (required): <em>{{ count() }}</em></p>
      <p><strong>doubled</strong> (computed from count): <em>{{ doubled() }}</em></p>
    </div>
  `,
  styles: [`
    .child-box {
      padding: 0.75rem 1rem;
      background: #f7fafc;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      font-size: 0.875rem;
      p { margin: 0.2rem 0; }
      em { color: #3182ce; font-style: normal; font-weight: 600; }
    }
  `],
})
export class SignalInputChildComponent {
  name = input<string>('World');      // optional with default
  count = input.required<number>();   // required — will throw if not passed

  doubled = computed(() => this.count() * 2);
}
```

- [ ] **Step 2: Create `signal-inputs-demo.component.ts`**

```typescript
import { Component, signal } from '@angular/core';
import { SignalInputChildComponent } from './signal-input-child.component';

@Component({
  selector: 'app-signal-inputs-demo',
  imports: [SignalInputChildComponent],
  templateUrl: './signal-inputs-demo.component.html',
  styleUrl: './signal-inputs-demo.component.scss',
})
export class SignalInputsDemoComponent {
  parentName = signal('Angular');
  parentCount = signal(5);

  incrementCount() {
    this.parentCount.update((v) => v + 1);
  }
}
```

- [ ] **Step 3: Create `signal-inputs-demo.component.html`**

```html
<div class="demo">
  <h2>Signal Inputs</h2>

  <section class="section">
    <h3>input() and input.required()</h3>
    <p class="hint">Change the values below — the child component updates instantly via signals.</p>

    <div class="controls">
      <label>
        name (optional):
        <input type="text" [value]="parentName()" (input)="parentName.set($any($event.target).value)" />
      </label>

      <label>
        count (required):
        <span class="count-display">{{ parentCount() }}</span>
        <button (click)="incrementCount()">+1</button>
      </label>
    </div>

    <app-signal-input-child [name]="parentName()" [count]="parentCount()" />
  </section>
</div>
```

- [ ] **Step 4: Create `signal-inputs-demo.component.scss`**

```scss
.demo {
  max-width: 600px;

  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1a202c;
    margin: 0 0 1.5rem;
  }
}

.section {
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;

  h3 {
    font-size: 0.9rem;
    font-weight: 600;
    color: #4a5568;
    margin: 0 0 0.75rem;
    font-family: monospace;
  }
}

.hint {
  font-size: 0.85rem;
  color: #718096;
  margin: 0 0 1rem;
}

.controls {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: #4a5568;
}

input[type='text'] {
  padding: 0.35rem 0.6rem;
  border: 1px solid #cbd5e0;
  border-radius: 5px;
  font-size: 0.875rem;
  width: 160px;
}

.count-display {
  font-weight: 600;
  color: #3182ce;
  min-width: 2rem;
  text-align: center;
}

button {
  padding: 0.3rem 0.7rem;
  border: 1px solid #cbd5e0;
  border-radius: 5px;
  background: #fff;
  cursor: pointer;
  font-size: 0.875rem;

  &:hover { background: #edf2f7; }
}
```

- [ ] **Step 5: Create `signal-inputs/README.md`**

```markdown
# Signal Inputs (Angular v17)

## What it is

Signal inputs replace the `@Input()` decorator with a function-based API that returns a signal. This means the input value is reactive — you can use it in `computed()` and `effect()` without any extra wiring.

## Before v17

```typescript
@Input() name: string = 'World';
@Input({ required: true }) count!: number;
```

These were plain class properties, not signals. To react to changes you had to use `ngOnChanges` or `SimpleChanges`.

## Key API

```typescript
import { input, computed } from '@angular/core';

// Optional input with default value
name = input<string>('World');         // Signal<string>

// Required input — throws if not provided
count = input.required<number>();       // Signal<number>

// Use in computed()
doubled = computed(() => this.count() * 2);

// Read value
this.name()   // 'World' or whatever was passed
```

In templates, pass them like regular inputs:
```html
<app-child [name]="someSignal()" [count]="5" />
```

## This demo

The parent has two signals (`parentName`, `parentCount`) that it passes to `SignalInputChildComponent`. The child declares both as signal inputs and derives `doubled` with `computed()`. Changing the parent values updates the child instantly.
```

- [ ] **Step 6: Commit**

```bash
git add src/components/playground/signal-inputs/
git commit -m "feat: add Signal Inputs demo (input(), input.required())"
```

---

## Task 9: Signal Outputs demo

**Files:**
- Create: `src/components/playground/signal-outputs/signal-output-child.component.ts`
- Create: `src/components/playground/signal-outputs/signal-outputs-demo.component.ts`
- Create: `src/components/playground/signal-outputs/signal-outputs-demo.component.html`
- Create: `src/components/playground/signal-outputs/signal-outputs-demo.component.scss`
- Create: `src/components/playground/signal-outputs/README.md`

- [ ] **Step 1: Create `signal-output-child.component.ts`**

```typescript
import { Component, output } from '@angular/core';

@Component({
  selector: 'app-signal-output-child',
  template: `
    <div class="child-box">
      <p>Child component — click a button to emit an event to the parent:</p>
      <div class="btns">
        <button (click)="greet.emit('Hello!')">Emit "Hello!"</button>
        <button (click)="greet.emit('Hi there!')">Emit "Hi there!"</button>
        <button (click)="greet.emit('Goodbye!')">Emit "Goodbye!"</button>
      </div>
    </div>
  `,
  styles: [`
    .child-box {
      padding: 1rem;
      background: #fffbeb;
      border: 1px solid #fbd38d;
      border-radius: 6px;
      font-size: 0.875rem;
    }
    p { margin: 0 0 0.75rem; color: #744210; }
    .btns { display: flex; gap: 0.5rem; flex-wrap: wrap; }
    button {
      padding: 0.4rem 0.8rem;
      border: 1px solid #f6ad55;
      border-radius: 5px;
      background: #fff;
      cursor: pointer;
      font-size: 0.8rem;
      color: #744210;
      &:hover { background: #fefcbf; }
    }
  `],
})
export class SignalOutputChildComponent {
  greet = output<string>();
}
```

- [ ] **Step 2: Create `signal-outputs-demo.component.ts`**

```typescript
import { Component, signal } from '@angular/core';
import { SignalOutputChildComponent } from './signal-output-child.component';

@Component({
  selector: 'app-signal-outputs-demo',
  imports: [SignalOutputChildComponent],
  templateUrl: './signal-outputs-demo.component.html',
  styleUrl: './signal-outputs-demo.component.scss',
})
export class SignalOutputsDemoComponent {
  receivedEvents = signal<string[]>([]);

  onGreet(message: string) {
    this.receivedEvents.update((log) => [
      `${new Date().toLocaleTimeString()}: "${message}"`,
      ...log.slice(0, 4),
    ]);
  }
}
```

- [ ] **Step 3: Create `signal-outputs-demo.component.html`**

```html
<div class="demo">
  <h2>Signal Outputs</h2>

  <section class="section">
    <h3>output()</h3>
    <p class="hint">The child emits events; the parent listens via <code>(greet)="onGreet($event)"</code>.</p>

    <app-signal-output-child (greet)="onGreet($event)" />

    <div class="log-area">
      <p class="log-title">Parent received:</p>
      @for (entry of receivedEvents(); track entry) {
        <p class="log-entry">{{ entry }}</p>
      } @empty {
        <p class="empty">No events yet</p>
      }
    </div>
  </section>
</div>
```

- [ ] **Step 4: Create `signal-outputs-demo.component.scss`**

```scss
.demo {
  max-width: 600px;

  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1a202c;
    margin: 0 0 1.5rem;
  }
}

.section {
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;

  h3 {
    font-size: 0.9rem;
    font-weight: 600;
    color: #4a5568;
    margin: 0 0 0.75rem;
    font-family: monospace;
  }
}

.hint {
  font-size: 0.85rem;
  color: #718096;
  margin: 0 0 1rem;
}

.log-area {
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  background: #f7fafc;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
}

.log-title {
  font-size: 0.8rem;
  font-weight: 600;
  color: #718096;
  margin: 0 0 0.5rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.log-entry {
  font-family: monospace;
  font-size: 0.85rem;
  color: #2d3748;
  margin: 0.2rem 0;
}

.empty {
  font-size: 0.85rem;
  color: #a0aec0;
  margin: 0;
}

code {
  background: #edf2f7;
  padding: 0.1rem 0.3rem;
  border-radius: 3px;
  font-size: 0.85em;
}
```

- [ ] **Step 5: Create `signal-outputs/README.md`**

```markdown
# Signal Outputs (Angular v17)

## What it is

`output()` replaces `@Output() eventName = new EventEmitter<T>()` with a cleaner, function-based API. Unlike signal inputs, the output itself is not a signal — it's an `OutputEmitterRef<T>` — but it's consistent with the signal-based component API.

## Before v17

```typescript
@Output() greet = new EventEmitter<string>();

// emit:
this.greet.emit('Hello!');
```

Required importing `EventEmitter` and using a decorator.

## Key API

```typescript
import { output } from '@angular/core';

greet = output<string>();   // OutputEmitterRef<string>

// emit:
this.greet.emit('Hello!');
```

In the parent template, you listen the same way as before:
```html
<app-child (greet)="onGreet($event)" />
```

## This demo

`SignalOutputChildComponent` declares `greet = output<string>()` and emits different strings on button clicks. The parent listens and appends each received event to a log.
```

- [ ] **Step 6: Commit**

```bash
git add src/components/playground/signal-outputs/
git commit -m "feat: add Signal Outputs demo (output())"
```

---

## Task 10: Signal Queries demo

**Files:**
- Create: `src/components/playground/signal-queries/query-item.component.ts`
- Create: `src/components/playground/signal-queries/signal-queries-demo.component.ts`
- Create: `src/components/playground/signal-queries/signal-queries-demo.component.html`
- Create: `src/components/playground/signal-queries/signal-queries-demo.component.scss`
- Create: `src/components/playground/signal-queries/README.md`

- [ ] **Step 1: Create `query-item.component.ts`**

```typescript
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-query-item',
  template: `<span class="item-chip">{{ label() }}</span>`,
  styles: [`
    .item-chip {
      display: inline-block;
      padding: 0.25rem 0.6rem;
      background: #ebf8ff;
      color: #2b6cb0;
      border-radius: 4px;
      font-size: 0.8rem;
      font-weight: 500;
    }
  `],
})
export class QueryItemComponent {
  label = input.required<string>();
}
```

- [ ] **Step 2: Create `signal-queries-demo.component.ts`**

```typescript
import { Component, signal, viewChild, viewChildren, ElementRef, computed } from '@angular/core';
import { QueryItemComponent } from './query-item.component';

@Component({
  selector: 'app-signal-queries-demo',
  imports: [QueryItemComponent],
  templateUrl: './signal-queries-demo.component.html',
  styleUrl: './signal-queries-demo.component.scss',
})
export class SignalQueriesDemoComponent {
  items = signal(['Alpha', 'Beta', 'Gamma', 'Delta']);

  // viewChild by template reference variable
  titleRef = viewChild<ElementRef>('titleRef');

  // viewChildren by component type — returns a Signal<readonly QueryItemComponent[]>
  itemComponents = viewChildren(QueryItemComponent);

  // Derived info strings — update automatically as signals change
  viewChildInfo = computed(() => {
    const el = this.titleRef()?.nativeElement;
    return el ? `tagName: ${el.tagName}, text: "${el.textContent.trim()}"` : 'not yet available';
  });

  viewChildrenInfo = computed(
    () =>
      `${this.itemComponents().length} instances: ${this.itemComponents()
        .map((c) => c.label())
        .join(', ')}`
  );

  addItem() {
    this.items.update((list) => [...list, `Item ${list.length + 1}`]);
  }
}
```

- [ ] **Step 3: Create `signal-queries-demo.component.html`**

```html
<div class="demo">
  <h2>Signal Queries</h2>

  <section class="section">
    <h3>viewChild&lt;ElementRef&gt;('titleRef')</h3>
    <h4 #titleRef>Hello from the DOM</h4>
    <div class="info-box">
      <code>{{ viewChildInfo() }}</code>
    </div>
  </section>

  <section class="section">
    <h3>viewChildren(QueryItemComponent)</h3>
    <p class="hint">Add items to see the count update.</p>
    <div class="items-row">
      @for (item of items(); track item) {
        <app-query-item [label]="item" />
      }
    </div>
    <button (click)="addItem()">Add item</button>
    <div class="info-box" style="margin-top: 0.75rem">
      <code>{{ viewChildrenInfo() }}</code>
    </div>
  </section>
</div>
```

- [ ] **Step 4: Create `signal-queries-demo.component.scss`**

```scss
.demo {
  max-width: 640px;

  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1a202c;
    margin: 0 0 1.5rem;
  }

  h4 {
    color: #2d3748;
    margin: 0 0 0.75rem;
  }
}

.section {
  margin-bottom: 1.5rem;
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;

  h3 {
    font-size: 0.9rem;
    font-weight: 600;
    color: #4a5568;
    margin: 0 0 0.75rem;
    font-family: monospace;
  }
}

.hint {
  font-size: 0.85rem;
  color: #718096;
  margin: 0 0 0.75rem;
}

.items-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 0.75rem;
}

button {
  padding: 0.4rem 0.8rem;
  border: 1px solid #cbd5e0;
  border-radius: 5px;
  background: #fff;
  cursor: pointer;
  font-size: 0.875rem;

  &:hover { background: #edf2f7; }
}

.info-box {
  padding: 0.6rem 0.9rem;
  background: #f7fafc;
  border: 1px solid #e2e8f0;
  border-radius: 5px;

  code {
    font-size: 0.8rem;
    color: #2d3748;
    word-break: break-all;
  }
}
```

- [ ] **Step 5: Create `signal-queries/README.md`**

```markdown
# Signal Queries (Angular v17)

## What it is

Signal queries replace `@ViewChild`, `@ViewChildren`, `@ContentChild`, and `@ContentChildren` decorators with function-based equivalents that return signals. The result is always up-to-date and reactive.

## Before v17

```typescript
@ViewChild('titleRef') titleRef!: ElementRef;
@ViewChildren(ChildComponent) children!: QueryList<ChildComponent>;

ngAfterViewInit() {
  console.log(this.titleRef.nativeElement.textContent);
  this.children.changes.subscribe(() => { /* react to changes */ });
}
```

`QueryList` required subscribing to `.changes` to react to updates. The decorator APIs were not signals.

## Key API

```typescript
import { viewChild, viewChildren, contentChild, contentChildren, ElementRef } from '@angular/core';

// Query a template reference variable
titleRef = viewChild<ElementRef>('titleRef');         // Signal<ElementRef | undefined>

// Required — throws if not found
titleRef = viewChild.required<ElementRef>('titleRef'); // Signal<ElementRef>

// Query all instances of a component type
items = viewChildren(ChildComponent);                  // Signal<readonly ChildComponent[]>

// Content queries (for projected content)
icon = contentChild('icon');
slots = contentChildren(SlotComponent);
```

Read the value like any signal: `this.titleRef()?.nativeElement`.

## This demo

- **viewChild**: Queries an `<h4 #titleRef>` element and reads its `tagName` and `textContent`.
- **viewChildren**: Queries all `QueryItemComponent` instances; clicking "Add item" updates the count automatically because `viewChildren()` is a signal.
```

- [ ] **Step 6: Commit**

```bash
git add src/components/playground/signal-queries/
git commit -m "feat: add Signal Queries demo (viewChild, viewChildren)"
```

---

## Task 11: model() demo

**Files:**
- Create: `src/components/playground/model-signal/counter-input.component.ts`
- Create: `src/components/playground/model-signal/model-signal-demo.component.ts`
- Create: `src/components/playground/model-signal/model-signal-demo.component.html`
- Create: `src/components/playground/model-signal/model-signal-demo.component.scss`
- Create: `src/components/playground/model-signal/README.md`

- [ ] **Step 1: Create `counter-input.component.ts`**

```typescript
import { Component, model } from '@angular/core';

@Component({
  selector: 'app-counter-input',
  template: `
    <div class="counter-input">
      <button (click)="decrement()">−</button>
      <span class="val">{{ value() }}</span>
      <button (click)="increment()">+</button>
    </div>
  `,
  styles: [`
    .counter-input {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.4rem 0.75rem;
      border: 1px solid #cbd5e0;
      border-radius: 8px;
      background: #fff;
    }
    .val {
      font-size: 1.25rem;
      font-weight: 700;
      min-width: 2rem;
      text-align: center;
      color: #2d3748;
    }
    button {
      padding: 0.2rem 0.5rem;
      border: none;
      background: none;
      cursor: pointer;
      font-size: 1.1rem;
      color: #4a5568;
      &:hover { color: #2b6cb0; }
    }
  `],
})
export class CounterInputComponent {
  value = model<number>(0);  // two-way signal binding

  increment() { this.value.update((v) => v + 1); }
  decrement() { this.value.update((v) => v - 1); }
}
```

- [ ] **Step 2: Create `model-signal-demo.component.ts`**

```typescript
import { Component, signal } from '@angular/core';
import { CounterInputComponent } from './counter-input.component';

@Component({
  selector: 'app-model-signal-demo',
  imports: [CounterInputComponent],
  templateUrl: './model-signal-demo.component.html',
  styleUrl: './model-signal-demo.component.scss',
})
export class ModelSignalDemoComponent {
  parentValue = signal(3);

  resetToTen() {
    this.parentValue.set(10);
  }
}
```

- [ ] **Step 3: Create `model-signal-demo.component.html`**

```html
<div class="demo">
  <h2>model()</h2>

  <section class="section">
    <h3>Two-way signal binding with [(value)]</h3>
    <p class="hint">
      The parent owns <code>parentValue</code>. The child's <code>+/−</code> buttons update it via
      <code>model()</code> — no <code>&#64;Output</code> needed.
    </p>

    <div class="binding-display">
      <div class="parent-box">
        <span class="label">Parent</span>
        <span class="big-value">{{ parentValue() }}</span>
        <button (click)="resetToTen()">Set to 10</button>
      </div>

      <span class="arrow">⟷</span>

      <div class="child-box">
        <span class="label">Child (CounterInputComponent)</span>
        <app-counter-input [(value)]="parentValue" />
      </div>
    </div>

    <p class="note">
      Both sides stay in sync: changing the counter in the child updates <code>parentValue</code>,
      and clicking "Set to 10" in the parent updates the child's display.
    </p>
  </section>
</div>
```

- [ ] **Step 4: Create `model-signal-demo.component.scss`**

```scss
.demo {
  max-width: 640px;

  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1a202c;
    margin: 0 0 1.5rem;
  }
}

.section {
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;

  h3 {
    font-size: 0.9rem;
    font-weight: 600;
    color: #4a5568;
    margin: 0 0 0.75rem;
    font-family: monospace;
  }
}

.hint {
  font-size: 0.85rem;
  color: #718096;
  margin: 0 0 1.25rem;
}

.binding-display {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.parent-box,
.child-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 1.25rem;
  border: 2px solid #bee3f8;
  border-radius: 8px;
  background: #ebf8ff;
  min-width: 140px;
}

.label {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #4a5568;
}

.big-value {
  font-size: 2.5rem;
  font-weight: 700;
  color: #2b6cb0;
}

.arrow {
  font-size: 1.5rem;
  color: #90cdf4;
}

button {
  padding: 0.35rem 0.75rem;
  border: 1px solid #90cdf4;
  border-radius: 5px;
  background: #fff;
  cursor: pointer;
  font-size: 0.8rem;
  color: #2b6cb0;

  &:hover { background: #bee3f8; }
}

.note {
  font-size: 0.82rem;
  color: #718096;
  margin: 0;
  padding: 0.6rem 0.9rem;
  background: #f7fafc;
  border-radius: 5px;
}

code {
  background: #edf2f7;
  padding: 0.1rem 0.3rem;
  border-radius: 3px;
  font-size: 0.85em;
}
```

- [ ] **Step 5: Create `model-signal/README.md`**

```markdown
# model() (Angular v17)

## What it is

`model()` creates a **two-way signal binding** for a component. It acts as both an `input()` (receives a value from the parent) and an `output()` (notifies the parent when the value changes). The parent binds with `[(propertyName)]` syntax — the same banana-in-a-box syntax used with `ngModel`.

## Before v17

Two-way binding required an `@Input` + `@Output` pair following a naming convention:

```typescript
@Input() value = 0;
@Output() valueChange = new EventEmitter<number>();

increment() {
  this.value++;
  this.valueChange.emit(this.value);
}
```

And the parent used: `<app-counter [(value)]="count" />`

## Key API

```typescript
import { model } from '@angular/core';

// In child component
value = model<number>(0);           // ModelSignal<number>

// Child modifies it:
this.value.update(v => v + 1);     // automatically notifies parent

// Parent binds:
// <app-child [(value)]="parentSignal" />

// Or one-way from parent:
// <app-child [value]="parentSignal()" (valueChange)="parentSignal.set($event)" />
```

## This demo

`CounterInputComponent` declares `value = model<number>(0)`. Its +/− buttons call `value.update()`. The parent holds `parentValue = signal(3)` and binds via `[(value)]="parentValue"`. Both sides stay in sync — clicking the counter changes the parent signal, and clicking "Set to 10" changes the child display.
```

- [ ] **Step 6: Commit**

```bash
git add src/components/playground/model-signal/
git commit -m "feat: add model() demo (two-way signal binding)"
```

---

## Task 12: @let demo

**Files:**
- Create: `src/components/playground/let/let-demo.component.ts`
- Create: `src/components/playground/let/let-demo.component.html`
- Create: `src/components/playground/let/let-demo.component.scss`
- Create: `src/components/playground/let/README.md`

- [ ] **Step 1: Create `let-demo.component.ts`**

```typescript
import { Component, signal, computed } from '@angular/core';

interface Product {
  name: string;
  price: number;
  qty: number;
}

@Component({
  selector: 'app-let-demo',
  templateUrl: './let-demo.component.html',
  styleUrl: './let-demo.component.scss',
})
export class LetDemoComponent {
  firstName = signal('Jane');
  lastName = signal('Doe');
  taxRate = signal(0.2);

  products = signal<Product[]>([
    { name: 'Widget', price: 9.99, qty: 3 },
    { name: 'Gadget', price: 24.5, qty: 1 },
    { name: 'Doohickey', price: 4.75, qty: 5 },
  ]);

  subtotal = computed(() =>
    this.products().reduce((sum, p) => sum + p.price * p.qty, 0)
  );
}
```

- [ ] **Step 2: Create `let-demo.component.html`**

```html
<div class="demo">
  <h2>@let</h2>

  <section class="section">
    <h3>Basic: storing a computed string</h3>
    @let fullName = firstName() + ' ' + lastName();
    @let greeting = 'Hello, ' + fullName + '!';

    <p class="result">{{ greeting }}</p>
    <p class="hint">
      <code>fullName</code> and <code>greeting</code> are template-local variables —
      they only exist within this template scope.
    </p>
  </section>

  <section class="section">
    <h3>Reusing a complex expression</h3>

    @let tax = subtotal() * taxRate();
    @let total = subtotal() + tax;
    @let formattedTotal = '$' + total.toFixed(2);

    <table class="price-table">
      <tbody>
        @for (p of products(); track p.name) {
          @let lineTotal = p.price * p.qty;
          <tr>
            <td>{{ p.name }}</td>
            <td>${{ p.price.toFixed(2) }} × {{ p.qty }}</td>
            <td>${{ lineTotal.toFixed(2) }}</td>
          </tr>
        }
        <tr class="subtotal-row">
          <td colspan="2">Subtotal</td>
          <td>${{ subtotal().toFixed(2) }}</td>
        </tr>
        <tr>
          <td colspan="2">Tax ({{ taxRate() * 100 }}%)</td>
          <td>${{ tax.toFixed(2) }}</td>
        </tr>
        <tr class="total-row">
          <td colspan="2"><strong>Total</strong></td>
          <td><strong>{{ formattedTotal }}</strong></td>
        </tr>
      </tbody>
    </table>
  </section>
</div>
```

- [ ] **Step 3: Create `let-demo.component.scss`**

```scss
.demo {
  max-width: 600px;

  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1a202c;
    margin: 0 0 1.5rem;
  }
}

.section {
  margin-bottom: 1.5rem;
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;

  h3 {
    font-size: 0.9rem;
    font-weight: 600;
    color: #4a5568;
    margin: 0 0 0.75rem;
    font-family: monospace;
  }
}

.result {
  font-size: 1.1rem;
  font-weight: 500;
  color: #2d3748;
  margin: 0 0 0.5rem;
}

.hint {
  font-size: 0.82rem;
  color: #718096;
  margin: 0;
}

.price-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;

  td {
    padding: 0.4rem 0.5rem;
    border-bottom: 1px solid #f0f4f8;
    color: #4a5568;

    &:last-child { text-align: right; }
  }

  .subtotal-row td {
    border-top: 2px solid #e2e8f0;
    color: #2d3748;
    font-weight: 500;
  }

  .total-row td {
    border-top: 2px solid #3182ce;
    color: #1a202c;
    font-size: 1rem;
  }
}

code {
  background: #edf2f7;
  padding: 0.1rem 0.3rem;
  border-radius: 3px;
  font-size: 0.85em;
}
```

- [ ] **Step 4: Create `let/README.md`**

```markdown
# @let (Angular v18)

## What it is

`@let` declares a template-local variable. It evaluates an expression once per change detection cycle and makes the result available by name in the current template scope. It's especially useful for:

- Storing the result of a complex expression to avoid repeating it
- Storing the result of a signal call to avoid calling it multiple times
- Storing an async pipe result for use in multiple places

## Before v18

To avoid repeating an expression, you had to either use a component property, a pipe, or a workaround like `*ngIf="expr as localVar"`. None of these were clean for arbitrary expressions.

## Key API

```html
@let fullName = user().firstName + ' ' + user().lastName;
@let total = price() * quantity();
@let isExpensive = total > 100;

<p>{{ fullName }}</p>
<p>Total: {{ total }}</p>
@if (isExpensive) { <span>Expensive!</span> }
```

Rules:
- `@let` variables are **read-only** — you cannot reassign them
- They are scoped to the current template block (and child blocks)
- They are re-evaluated on every change detection run
- They can reference other `@let` variables declared earlier in the same scope

## This demo

- **Basic**: `@let fullName` and `@let greeting` compose strings from signal values.
- **Price table**: `@let tax`, `@let total`, and `@let formattedTotal` compute derived values once and reuse them. Inside `@for`, `@let lineTotal` is scoped to each iteration.
```

- [ ] **Step 5: Commit**

```bash
git add src/components/playground/let/
git commit -m "feat: add @let demo (template local variables)"
```

---

## Task 13: ng-content fallback demo

**Files:**
- Create: `src/components/playground/ng-content-fallback/info-card.component.ts`
- Create: `src/components/playground/ng-content-fallback/ng-content-fallback-demo.component.ts`
- Create: `src/components/playground/ng-content-fallback/ng-content-fallback-demo.component.html`
- Create: `src/components/playground/ng-content-fallback/ng-content-fallback-demo.component.scss`
- Create: `src/components/playground/ng-content-fallback/README.md`

- [ ] **Step 1: Create `info-card.component.ts`**

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-info-card',
  template: `
    <div class="card">
      <div class="card-title">
        <ng-content select="[title]">Untitled Card</ng-content>
      </div>
      <div class="card-body">
        <ng-content>
          <em>No content was provided. This is the fallback.</em>
        </ng-content>
      </div>
    </div>
  `,
  styles: [`
    .card {
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      overflow: hidden;
      font-size: 0.875rem;
    }
    .card-title {
      padding: 0.6rem 1rem;
      background: #f7fafc;
      font-weight: 600;
      color: #2d3748;
      border-bottom: 1px solid #e2e8f0;
    }
    .card-body {
      padding: 0.75rem 1rem;
      color: #4a5568;
      em { color: #a0aec0; }
    }
  `],
})
export class InfoCardComponent {}
```

- [ ] **Step 2: Create `ng-content-fallback-demo.component.ts`**

```typescript
import { Component } from '@angular/core';
import { InfoCardComponent } from './info-card.component';

@Component({
  selector: 'app-ng-content-fallback-demo',
  imports: [InfoCardComponent],
  templateUrl: './ng-content-fallback-demo.component.html',
  styleUrl: './ng-content-fallback-demo.component.scss',
})
export class NgContentFallbackDemoComponent {}
```

- [ ] **Step 3: Create `ng-content-fallback-demo.component.html`**

```html
<div class="demo">
  <h2>ng-content fallback</h2>

  <section class="section">
    <h3>With content projected</h3>
    <p class="hint">Both the <code>[title]</code> slot and the default slot receive content.</p>

    <app-info-card>
      <span title>Angular is awesome</span>
      Angular v18 introduced fallback content for <code>ng-content</code> slots.
      This text is projected into the default slot.
    </app-info-card>
  </section>

  <section class="section">
    <h3>With title only (body uses fallback)</h3>
    <p class="hint">The <code>[title]</code> slot receives content, the default slot falls back.</p>

    <app-info-card>
      <span title>Just a title</span>
    </app-info-card>
  </section>

  <section class="section">
    <h3>No content at all (both slots use fallback)</h3>
    <p class="hint">Nothing is projected — both slots render their fallback content.</p>

    <app-info-card />
  </section>
</div>
```

- [ ] **Step 4: Create `ng-content-fallback-demo.component.scss`**

```scss
.demo {
  max-width: 600px;

  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1a202c;
    margin: 0 0 1.5rem;
  }
}

.section {
  margin-bottom: 1.5rem;
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;

  h3 {
    font-size: 0.9rem;
    font-weight: 600;
    color: #4a5568;
    margin: 0 0 0.5rem;
    font-family: monospace;
  }
}

.hint {
  font-size: 0.82rem;
  color: #718096;
  margin: 0 0 0.75rem;
}

code {
  background: #edf2f7;
  padding: 0.1rem 0.3rem;
  border-radius: 3px;
  font-size: 0.85em;
}
```

- [ ] **Step 5: Create `ng-content-fallback/README.md`**

```markdown
# ng-content fallback (Angular v18)

## What it is

Before Angular v18, `<ng-content>` slots were always empty if no content was projected into them. There was no way to specify default/fallback content.

Angular v18 added support for fallback content inside `<ng-content>` — if the parent provides no content for that slot, the fallback renders instead.

## Before v18

```html
<!-- child template -->
<div class="card">
  <ng-content />
  <!-- If nothing is projected, this is just empty -->
</div>
```

Workarounds required structural directives, extra inputs, or `@ContentChild` checks.

## Key API

```html
<!-- child template -->
<ng-content select="[title]">
  Default Title     <!-- renders if no [title] content is projected -->
</ng-content>

<ng-content>
  <em>No content provided.</em>  <!-- renders if nothing is projected -->
</ng-content>
```

The fallback content can be anything: text, elements, other components.

## This demo

`InfoCardComponent` has two `ng-content` slots: one for `[title]` and one default. The demo shows three usages:
1. Both slots filled — projected content renders.
2. Title filled, body empty — body slot shows its fallback.
3. Nothing projected — both slots show their fallbacks.
```

- [ ] **Step 6: Commit**

```bash
git add src/components/playground/ng-content-fallback/
git commit -m "feat: add ng-content fallback demo"
```

---

## Task 14: linkedSignal demo

**Files:**
- Create: `src/components/playground/linked-signal/linked-signal-demo.component.ts`
- Create: `src/components/playground/linked-signal/linked-signal-demo.component.html`
- Create: `src/components/playground/linked-signal/linked-signal-demo.component.scss`
- Create: `src/components/playground/linked-signal/README.md`

- [ ] **Step 1: Create `linked-signal-demo.component.ts`**

```typescript
import { Component, signal, linkedSignal } from '@angular/core';

interface Color {
  name: string;
  hex: string;
}

const ALL_COLORS: Color[] = [
  { name: 'Crimson', hex: '#DC143C' },
  { name: 'Coral', hex: '#FF6B6B' },
  { name: 'Goldenrod', hex: '#DAA520' },
  { name: 'Lime', hex: '#32CD32' },
  { name: 'Teal', hex: '#008080' },
  { name: 'Cobalt', hex: '#0047AB' },
  { name: 'Violet', hex: '#8B00FF' },
];

@Component({
  selector: 'app-linked-signal-demo',
  templateUrl: './linked-signal-demo.component.html',
  styleUrl: './linked-signal-demo.component.scss',
})
export class LinkedSignalDemoComponent {
  allColors = ALL_COLORS;
  filter = signal('');

  filteredColors = signal(this.allColors);

  // linkedSignal: resets to filteredColors()[0] whenever filteredColors changes
  selected = linkedSignal(() => this.filteredColors()[0] ?? null);

  applyFilter(term: string) {
    this.filter.set(term);
    this.filteredColors.set(
      term
        ? this.allColors.filter((c) =>
            c.name.toLowerCase().includes(term.toLowerCase())
          )
        : this.allColors
    );
    // selected automatically resets to the first item in the new list
  }

  selectColor(color: Color) {
    this.selected.set(color); // manual override still works
  }
}
```

- [ ] **Step 2: Create `linked-signal-demo.component.html`**

```html
<div class="demo">
  <h2>linkedSignal</h2>

  <section class="section">
    <h3>linkedSignal(() => source()[0])</h3>
    <p class="hint">
      <code>selected</code> is linked to <code>filteredColors</code>. When you filter the list,
      <code>selected</code> automatically resets to the first visible color. You can also
      manually click a color to override it.
    </p>

    <input
      type="text"
      placeholder="Filter colors…"
      [value]="filter()"
      (input)="applyFilter($any($event.target).value)"
      class="filter-input"
    />

    <div class="color-grid">
      @for (color of filteredColors(); track color.name) {
        <button
          class="color-chip"
          [class.active]="selected()?.name === color.name"
          [style.background]="color.hex"
          (click)="selectColor(color)"
          [title]="color.name"
        ></button>
      } @empty {
        <p class="empty">No colors match "{{ filter() }}"</p>
      }
    </div>

    <div class="selected-display" [style.border-color]="selected()?.hex ?? '#e2e8f0'">
      @if (selected()) {
        <span class="swatch" [style.background]="selected()!.hex"></span>
        <span>{{ selected()!.name }} — {{ selected()!.hex }}</span>
      } @else {
        <span class="none">No color selected</span>
      }
    </div>
  </section>
</div>
```

- [ ] **Step 3: Create `linked-signal-demo.component.scss`**

```scss
.demo {
  max-width: 600px;

  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1a202c;
    margin: 0 0 1.5rem;
  }
}

.section {
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;

  h3 {
    font-size: 0.9rem;
    font-weight: 600;
    color: #4a5568;
    margin: 0 0 0.75rem;
    font-family: monospace;
  }
}

.hint {
  font-size: 0.85rem;
  color: #718096;
  margin: 0 0 1rem;
}

.filter-input {
  width: 100%;
  padding: 0.45rem 0.75rem;
  border: 1px solid #cbd5e0;
  border-radius: 6px;
  font-size: 0.875rem;
  margin-bottom: 0.75rem;
  box-sizing: border-box;

  &:focus { outline: 2px solid #90cdf4; border-color: #90cdf4; }
}

.color-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
  min-height: 2.5rem;
}

.color-chip {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 3px solid transparent;
  cursor: pointer;
  transition: transform 0.1s, border-color 0.1s;

  &:hover { transform: scale(1.15); }
  &.active { border-color: #1a202c; transform: scale(1.1); }
}

.selected-display {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.875rem;
  color: #2d3748;
  transition: border-color 0.2s;
}

.swatch {
  width: 24px;
  height: 24px;
  border-radius: 4px;
  flex-shrink: 0;
}

.none {
  color: #a0aec0;
}

.empty {
  font-size: 0.85rem;
  color: #a0aec0;
  margin: 0;
}

code {
  background: #edf2f7;
  padding: 0.1rem 0.3rem;
  border-radius: 3px;
  font-size: 0.85em;
}
```

- [ ] **Step 4: Create `linked-signal/README.md`**

```markdown
# linkedSignal (Angular v19)

## What it is

`linkedSignal` creates a **writable** signal whose value is automatically reset whenever a source signal changes. It solves the common pattern of "keep a selection in sync with a list — reset to a default when the list changes, but allow manual overrides."

A plain `computed()` is read-only. `linkedSignal` is writable — the user can set it manually, but it still auto-resets when the source changes.

## Before v19

This pattern required an `effect()` to reset a `signal()` when another signal changed:

```typescript
items = signal(['a', 'b', 'c']);
selected = signal('a');

constructor() {
  effect(() => {
    // reset whenever items changes
    this.selected.set(this.items()[0]);
  }, { allowSignalWrites: true });
}
```

This was verbose, relied on `allowSignalWrites`, and could cause timing issues.

## Key API

```typescript
import { linkedSignal } from '@angular/core';

const items = signal(['a', 'b', 'c']);

// Resets to items()[0] whenever items changes
const selected = linkedSignal(() => items()[0]);

// Manual override still works:
selected.set('b');

// When items changes, selected resets:
items.set(['x', 'y']);
selected(); // → 'x'
```

## This demo

A list of colors can be filtered by name. `selected` is a `linkedSignal` linked to `filteredColors()[0]`. Typing in the filter box changes `filteredColors`, which automatically resets `selected` to the first result. Clicking a color manually overrides `selected` — but the next filter change resets it again.
```

- [ ] **Step 5: Commit**

```bash
git add src/components/playground/linked-signal/
git commit -m "feat: add linkedSignal demo"
```

---

## Task 15: resource() + httpResource() demo

**Files:**
- Create: `src/components/playground/resource/resource-demo.component.ts`
- Create: `src/components/playground/resource/resource-demo.component.html`
- Create: `src/components/playground/resource/resource-demo.component.scss`
- Create: `src/components/playground/resource/README.md`

- [ ] **Step 1: Create `resource-demo.component.ts`**

```typescript
import { Component, signal, resource } from '@angular/core';
import { httpResource } from '@angular/common/http';

interface Post {
  id: number;
  title: string;
  body: string;
}

@Component({
  selector: 'app-resource-demo',
  templateUrl: './resource-demo.component.html',
  styleUrl: './resource-demo.component.scss',
})
export class ResourceDemoComponent {
  // --- resource() ---
  postId = signal(1);

  postResource = resource<Post, number>({
    request: this.postId,
    loader: async ({ request: id }) => {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json() as Promise<Post>;
    },
  });

  // --- httpResource() ---
  // Re-fetches automatically when postId changes
  postHttp = httpResource<Post>(
    () => `https://jsonplaceholder.typicode.com/posts/${this.postId()}`
  );

  prevPost() {
    this.postId.update((id) => Math.max(1, id - 1));
  }

  nextPost() {
    this.postId.update((id) => Math.min(100, id + 1));
  }
}
```

- [ ] **Step 2: Create `resource-demo.component.html`**

```html
<div class="demo">
  <h2>resource() + httpResource()</h2>

  <div class="nav-controls">
    <button (click)="prevPost()" [disabled]="postId() <= 1">← Prev</button>
    <span class="post-id">Post #{{ postId() }}</span>
    <button (click)="nextPost()" [disabled]="postId() >= 100">Next →</button>
  </div>

  <!-- resource() -->
  <section class="section">
    <h3>resource()</h3>
    <p class="hint">Manual fetch with an async loader function. Re-fetches when <code>postId</code> changes.</p>

    @if (postResource.isLoading()) {
      <div class="state loading">⏳ Loading…</div>
    } @else if (postResource.error()) {
      <div class="state error">❌ Error: {{ postResource.error() }}</div>
    } @else if (postResource.value()) {
      <div class="post-card">
        <p class="post-title">{{ postResource.value()!.title }}</p>
        <p class="post-body">{{ postResource.value()!.body }}</p>
      </div>
    }
  </section>

  <!-- httpResource() -->
  <section class="section">
    <h3>httpResource()</h3>
    <p class="hint">Uses Angular's <code>HttpClient</code> under the hood. Same post, same ID.</p>

    @if (postHttp.isLoading()) {
      <div class="state loading">⏳ Loading…</div>
    } @else if (postHttp.error()) {
      <div class="state error">❌ Error: {{ postHttp.error() }}</div>
    } @else if (postHttp.value()) {
      <div class="post-card">
        <p class="post-title">{{ postHttp.value()!.title }}</p>
        <p class="post-body">{{ postHttp.value()!.body }}</p>
      </div>
    }
  </section>
</div>
```

- [ ] **Step 3: Create `resource-demo.component.scss`**

```scss
.demo {
  max-width: 600px;

  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1a202c;
    margin: 0 0 1.25rem;
  }
}

.nav-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.post-id {
  font-weight: 600;
  font-size: 1rem;
  color: #2d3748;
  min-width: 6rem;
  text-align: center;
}

button {
  padding: 0.4rem 0.9rem;
  border: 1px solid #cbd5e0;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
  font-size: 0.875rem;
  color: #2d3748;

  &:hover:not(:disabled) { background: #edf2f7; }
  &:disabled { opacity: 0.4; cursor: default; }
}

.section {
  margin-bottom: 1.5rem;
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;

  h3 {
    font-size: 0.9rem;
    font-weight: 600;
    color: #4a5568;
    margin: 0 0 0.5rem;
    font-family: monospace;
  }
}

.hint {
  font-size: 0.82rem;
  color: #718096;
  margin: 0 0 0.75rem;
}

.state {
  padding: 0.75rem 1rem;
  border-radius: 6px;
  font-size: 0.875rem;

  &.loading { background: #fffbeb; color: #b7791f; border: 1px solid #fbd38d; }
  &.error { background: #fff5f5; color: #c53030; border: 1px solid #feb2b2; }
}

.post-card {
  padding: 0.75rem 1rem;
  background: #f7fafc;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
}

.post-title {
  font-weight: 600;
  color: #2d3748;
  margin: 0 0 0.4rem;
  text-transform: capitalize;
}

.post-body {
  font-size: 0.85rem;
  color: #718096;
  margin: 0;
  line-height: 1.5;
}

code {
  background: #edf2f7;
  padding: 0.1rem 0.3rem;
  border-radius: 3px;
  font-size: 0.85em;
}
```

- [ ] **Step 4: Create `resource/README.md`**

```markdown
# resource() + httpResource() (Angular v19+)

## What it is

`resource()` and `httpResource()` are Angular's built-in primitives for async data fetching. They expose reactive `isLoading()`, `value()`, and `error()` signals, so you can drive loading states declaratively without manually managing observables or promises.

- **`resource()`** — general-purpose: accepts any `async` loader function (fetch, third-party SDKs, etc.)
- **`httpResource()`** — convenience wrapper that uses Angular's `HttpClient`, enabling SSR transfer state, interceptors, and other HttpClient features

Both re-fetch automatically when their reactive inputs (signals) change.

## Before v19

Async data fetching required RxJS:

```typescript
user$ = this.userId$.pipe(
  switchMap(id => this.http.get<User>(`/users/${id}`)),
  shareReplay(1)
);
isLoading = false;
error: Error | null = null;
```

Template required `async` pipe, manual loading/error state tracking, and careful subscription management.

## Key API

```typescript
import { resource, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';

const id = signal(1);

// resource() — any async loader
const postResource = resource<Post, number>({
  request: id,
  loader: async ({ request: id }) => {
    const res = await fetch(`/posts/${id}`);
    return res.json() as Post;
  },
});

// httpResource() — uses HttpClient
const postHttp = httpResource<Post>(() => `/posts/${id()}`);

// Both expose signals:
postResource.isLoading()  // boolean
postResource.value()      // Post | undefined
postResource.error()      // unknown
postResource.reload()     // force re-fetch
```

**`httpResource` requires `provideHttpClient()` in `app.config.ts`.**

## This demo

Both `resource()` and `httpResource()` fetch the same post from `jsonplaceholder.typicode.com`. The Prev/Next buttons change `postId`, causing both resources to re-fetch automatically. The `@if` blocks in the template react to `isLoading()` and `error()` signals.
```

- [ ] **Step 5: Verify the full playground works**

Run: `npm start`
Navigate through every route in the sidebar — verify each demo renders and is interactive.

- [ ] **Step 6: Final commit**

```bash
git add src/components/playground/resource/
git commit -m "feat: add resource() + httpResource() demo"
```
