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
