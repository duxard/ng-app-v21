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
