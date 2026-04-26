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
