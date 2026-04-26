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
