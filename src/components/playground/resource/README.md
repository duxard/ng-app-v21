# resource() + httpResource() (Angular v19+)

## What it is

`resource()` and `httpResource()` are Angular's built-in primitives for async data fetching. They expose reactive `isLoading()`, `value()`, and `error()` signals, so you can drive loading states declaratively without manually managing observables or promises.

- **`resource()`** — general-purpose: accepts any `async` loader function (fetch, third-party SDKs, etc.)
- **`httpResource()`** — convenience wrapper that uses Angular's `HttpClient`, enabling SSR transfer state, interceptors, and other HttpClient features

Both re-fetch automatically when their reactive inputs (signals) change.

## Before v19

Async data fetching required RxJS:

```typescript
user$ = this.userId$.pipe(
  switchMap(id => this.http.get<User>(`/users/${id}`)),
  shareReplay(1)
);
isLoading = false;
error: Error | null = null;
```

Template required `async` pipe, manual loading/error state tracking, and careful subscription management.

## Key API

```typescript
import { resource, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';

const id = signal(1);

// resource() — any async loader
const postResource = resource<Post, number>({
  request: id,
  loader: async ({ request: id }) => {
    const res = await fetch(`/posts/${id}`);
    return res.json() as Post;
  },
});

// httpResource() — uses HttpClient
const postHttp = httpResource<Post>(() => `/posts/${id()}`);

// Both expose signals:
postResource.isLoading()  // boolean
postResource.value()      // Post | undefined
postResource.error()      // unknown
postResource.reload()     // force re-fetch
```

**`httpResource` requires `provideHttpClient()` in `app.config.ts`.**

## This demo

Both `resource()` and `httpResource()` fetch the same post from `jsonplaceholder.typicode.com`. The Prev/Next buttons change `postId`, causing both resources to re-fetch automatically. The `@if` blocks in the template react to `isLoading()` and `error()` signals.
