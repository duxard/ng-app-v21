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
items = viewChildren(QueryItemComponent);              // Signal<readonly QueryItemComponent[]>

// Content queries (for projected content)
icon = contentChild('icon');
slots = contentChildren(SlotComponent);
```

Read the value like any signal: `this.titleRef()?.nativeElement`.

## This demo

- **viewChild**: Queries an `<h4 #titleRef>` element and reads its `tagName` and `textContent`.
- **viewChildren**: Queries all `QueryItemComponent` instances; clicking "Add item" updates the count automatically because `viewChildren()` is a signal.
