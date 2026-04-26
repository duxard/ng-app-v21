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
