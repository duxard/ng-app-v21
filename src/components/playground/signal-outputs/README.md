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
