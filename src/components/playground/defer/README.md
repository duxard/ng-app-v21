# @defer (Angular v17)

## What it is

`@defer` is a template block that lazy-loads its content — both the component code and its dependencies — only when a trigger condition is met. It enables declarative code splitting without any manual `loadComponent` calls.

## Before v17

Lazy loading UI content required manual `ViewContainerRef.createComponent()` or separate routes with `loadComponent`. There was no way to defer a block within a template.

## Key API

```html
@defer (on <trigger>) {
  <!-- loaded lazily -->
  <app-heavy-component />
} @loading (minimum 300ms) {
  <!-- shown while the chunk is downloading -->
  <p>Loading…</p>
} @placeholder {
  <!-- shown before the trigger fires -->
  <p>Content not loaded yet</p>
} @error {
  <!-- shown if loading fails -->
  <p>Failed to load</p>
}
```

**Built-in triggers:**

| Trigger | When |
|---------|------|
| `on idle` | Browser is idle |
| `on viewport(ref)` | Element enters the viewport |
| `on interaction(ref)` | User clicks or focuses the element |
| `on hover(ref)` | User hovers over the element |
| `on timer(Xms)` | After X milliseconds |
| `when condition` | When an expression becomes truthy |

## This demo

- **on interaction(loadBtn)**: Click the button to trigger loading. The `@placeholder` shows before the click, `@loading` shows briefly while loading, then the component renders.
- **on timer(3s)**: Automatically loads 3 seconds after the component mounts. Watch the placeholder transition to the loaded state.
