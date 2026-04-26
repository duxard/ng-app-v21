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
