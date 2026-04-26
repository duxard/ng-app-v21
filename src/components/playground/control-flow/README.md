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
