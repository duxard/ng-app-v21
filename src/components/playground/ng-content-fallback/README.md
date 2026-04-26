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
