# Angular Interview FAQ

---

## Table of Contents

1. [Core Concepts](#core-concepts)
2. [Components](#components)
3. [Data Binding](#data-binding)
4. [Directives](#directives)
5. [Dependency Injection & Services](#dependency-injection--services)
6. [Lifecycle Hooks](#lifecycle-hooks)
7. [Change Detection](#change-detection)
8. [Signals](#signals)
9. [Routing](#routing)
10. [Forms](#forms)
11. [HTTP & Observables](#http--observables)
12. [Pipes](#pipes)
13. [Content Projection](#content-projection)
14. [Performance Optimization](#performance-optimization)
15. [Testing](#testing)

---

## Core Concepts

### What is Angular?

Angular is a TypeScript-based front-end framework maintained by Google for building single-page applications (SPAs). It provides a complete solution: routing, forms, HTTP, DI, animations, and more — out of the box.

### What is the difference between Angular and AngularJS?

| | AngularJS (1.x) | Angular (2+) |
|---|---|---|
| Language | JavaScript | TypeScript |
| Architecture | MVC | Component-based |
| DI | Own system | Hierarchical injector |
| Mobile | Limited | Designed for mobile |
| Performance | Two-way binding with digest cycle | Change detection with Zones/Signals |

### What is a standalone component? How does it differ from NgModule-based?

Before Angular 14, every component had to belong to an `NgModule`. **Standalone components** declare their own dependencies directly — no `NgModule` needed.

```typescript
// Old (NgModule-based)
@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, RouterModule],
  bootstrap: [AppComponent],
})
export class AppModule {}

// Modern (standalone)
@Component({
  selector: 'app-root',
  standalone: true,           // <-- no NgModule needed
  imports: [RouterOutlet],    // import dependencies directly
  template: '<router-outlet />',
})
export class AppComponent {}
```

Angular 17+ makes standalone the default. NgModules still work but are no longer required.

---

## Components

### What is a component?

A component is the fundamental building block of an Angular UI. It combines:
- A **class** (logic)
- A **template** (HTML view)
- **Styles** (scoped CSS/SCSS)

```typescript
@Component({
  selector: 'app-user',
  standalone: true,
  template: `<p>Hello, {{ name }}</p>`,
})
export class UserComponent {
  name = 'Alice';
}
```

### What is the difference between a component and a directive?

- A **component** has a template (it renders UI).
- A **directive** modifies existing elements but has no template of its own.

A component IS a directive — with a template.

### What are `@Input()` and `@Output()`?

They enable parent–child communication.

```typescript
// Child component
@Component({ selector: 'app-child', template: `<button (click)="clicked.emit()">{{ label }}</button>` })
export class ChildComponent {
  @Input() label = '';
  @Output() clicked = new EventEmitter<void>();
}

// Parent template
// <app-child label="Click me" (clicked)="onClicked()" />
```

### What is the `input()` / `output()` signal-based API? (Angular 17+)

A modern alternative to `@Input()` / `@Output()` that integrates with the signal system:

```typescript
export class ChildComponent {
  label = input<string>('');          // reactive, typed
  clicked = output<void>();

  handleClick() {
    this.clicked.emit();
  }
}
```

`input()` returns a signal, so you can use it in `computed()` or `effect()` without `@Input()`.

### What is `model()` (Angular 17+)?

`model()` creates a **two-way bindable signal** — shorthand for an input + an output:

```typescript
// Child
export class ToggleComponent {
  checked = model(false);   // creates [checked] input + (checkedChange) output
}

// Parent template
// <app-toggle [(checked)]="isOn" />
```

### What are `ViewChild` and `ContentChild`?

- `@ViewChild` — queries an element **inside the component's own template**.
- `@ContentChild` — queries an element **projected via `<ng-content>`**.

```typescript
@Component({
  template: `<input #myInput />`,
})
export class MyComponent implements AfterViewInit {
  @ViewChild('myInput') input!: ElementRef;

  ngAfterViewInit() {
    this.input.nativeElement.focus();
  }
}
```

---

## Data Binding

### What are the four types of data binding?

| Type | Syntax | Direction |
|---|---|---|
| Interpolation | `{{ value }}` | Component → DOM |
| Property binding | `[property]="value"` | Component → DOM |
| Event binding | `(event)="handler()"` | DOM → Component |
| Two-way binding | `[(ngModel)]="value"` | Both |

```html
<p>{{ title }}</p>                    <!-- interpolation -->
<img [src]="imageUrl" />              <!-- property binding -->
<button (click)="save()">Save</button><!-- event binding -->
<input [(ngModel)]="username" />      <!-- two-way binding -->
```

### What is the difference between `[property]` and `{{interpolation}}`?

`[property]="expr"` binds any JS value (objects, booleans, numbers) to a DOM property.
`{{ expr }}` always converts to a string and inserts it as text content.

```html
<input [disabled]="isDisabled" />   <!-- boolean works correctly -->
<input disabled="{{ isDisabled }}" /><!-- WRONG: always sets the attribute -->
```

---

## Directives

### What is the difference between structural and attribute directives?

- **Structural directives** change the DOM layout (add/remove elements). They use `*` prefix.
- **Attribute directives** change the appearance or behavior of an existing element.

```html
<!-- Structural -->
@if (isLoggedIn) { <p>Welcome!</p> }
@for (item of items; track item.id) { <li>{{ item.name }}</li> }

<!-- Attribute -->
<p [ngClass]="{ active: isActive }">Text</p>
<p [ngStyle]="{ color: textColor }">Text</p>
```

### What is the new built-in control flow syntax? (Angular 17+)

Angular 17 replaced `*ngIf` / `*ngFor` / `*ngSwitch` with native template syntax:

```html
@if (user) {
  <p>Hello, {{ user.name }}</p>
} @else {
  <p>Please log in.</p>
}

@for (item of items; track item.id) {
  <li>{{ item.name }}</li>
} @empty {
  <li>No items found.</li>
}

@switch (status) {
  @case ('active') { <span>Active</span> }
  @case ('inactive') { <span>Inactive</span> }
  @default { <span>Unknown</span> }
}
```

Benefits over `*ngIf`/`*ngFor`: better performance, mandatory `track`, type narrowing, built-in `@empty` block.

### How do you create a custom attribute directive?

```typescript
@Directive({
  selector: '[appHighlight]',
  standalone: true,
})
export class HighlightDirective {
  @Input() appHighlight = 'yellow';

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter')
  onMouseEnter() {
    this.el.nativeElement.style.backgroundColor = this.appHighlight;
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.el.nativeElement.style.backgroundColor = '';
  }
}
```

```html
<p appHighlight="lightblue">Hover over me</p>
```

---

## Dependency Injection & Services

### What is Dependency Injection (DI)?

DI is a design pattern where a class receives its dependencies from an external source rather than creating them itself. Angular's DI system instantiates services and injects them where needed.

### What is a service?

A service is a class marked with `@Injectable()` used to share logic, data, or HTTP calls across components.

```typescript
@Injectable({ providedIn: 'root' })  // singleton for the whole app
export class UserService {
  getUsers() {
    return this.http.get<User[]>('/api/users');
  }
  constructor(private http: HttpClient) {}
}
```

### What does `providedIn: 'root'` mean?

The service is registered in the **root injector** — one shared instance exists for the entire application. It's also **tree-shakeable**: if nothing injects it, it won't be in the bundle.

### What is the difference between `providedIn: 'root'` and providing in a component?

```typescript
// Root — singleton shared everywhere
@Injectable({ providedIn: 'root' })
export class SharedService {}

// Component — new instance per component (and its children)
@Component({
  providers: [LocalService],  // new instance for this subtree
})
export class MyComponent {}
```

### What is the `inject()` function? (Angular 14+)

`inject()` lets you inject dependencies outside of a constructor — useful in functions, factories, and standalone code:

```typescript
@Component({ ... })
export class MyComponent {
  // Instead of constructor(private userService: UserService) {}
  private userService = inject(UserService);
}
```

---

## Lifecycle Hooks

### What are the main lifecycle hooks and when do they fire?

| Hook | When it fires |
|---|---|
| `ngOnChanges` | Input value changes (before `ngOnInit`) |
| `ngOnInit` | After first `ngOnChanges`; component is initialized |
| `ngDoCheck` | Every change detection cycle |
| `ngAfterContentInit` | After `<ng-content>` is projected |
| `ngAfterContentChecked` | After projected content is checked |
| `ngAfterViewInit` | After the component's view (and child views) is initialized |
| `ngAfterViewChecked` | After the view is checked |
| `ngOnDestroy` | Before the component is destroyed |

### What is `ngOnInit` used for?

Initialization logic that depends on inputs — HTTP calls, setup that shouldn't be in the constructor.

```typescript
export class UserComponent implements OnInit {
  @Input() userId!: number;
  user!: User;

  constructor(private userService: UserService) {}

  ngOnInit() {
    // userId is now set
    this.userService.getUser(this.userId).subscribe(u => this.user = u);
  }
}
```

### When would you use `ngOnDestroy`?

Cleanup to prevent memory leaks — unsubscribing from observables, clearing timers, detaching event listeners.

```typescript
export class MyComponent implements OnDestroy {
  private sub!: Subscription;

  ngOnInit() {
    this.sub = this.service.data$.subscribe(...);
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
```

Modern alternative: use `takeUntilDestroyed()` from `@angular/core/rxjs-interop`.

---

## Change Detection

### What is change detection?

Angular's mechanism to synchronize the component's data with its view. When data changes, Angular updates the DOM to reflect it.

### What is the difference between `Default` and `OnPush` change detection?

- **Default**: Angular checks every component in the tree on every event/tick.
- **OnPush**: Angular only checks the component when:
  - An `@Input()` reference changes
  - An event originates from the component or its children
  - An `async` pipe resolves
  - You manually call `markForCheck()` or `detectChanges()`

```typescript
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,  // <--
  template: `{{ data.value }}`,
})
export class OptimizedComponent {
  @Input() data!: { value: string };
}
```

### Why use `OnPush`?

Performance. With `OnPush`, Angular skips checking the component unless inputs change. Essential for large lists or frequently-rendered components.

### What is Zone.js?

Zone.js patches browser APIs (setTimeout, XHR, Promises, event listeners) to notify Angular when async operations complete, triggering change detection automatically.

Angular 18+ supports **zoneless** mode (`provideZonelessChangeDetection()`) where change detection is driven by signals instead of Zone.js patches.

---

## Signals

### What is a signal?

A signal is a reactive primitive introduced in Angular 16. It holds a value and notifies consumers when the value changes — without Zone.js.

```typescript
import { signal, computed, effect } from '@angular/core';

const count = signal(0);           // writable signal
const doubled = computed(() => count() * 2);  // derived signal

effect(() => {
  console.log('Count changed:', count());     // runs when count changes
});

count.set(5);       // set a new value
count.update(v => v + 1);  // update based on current value
count();            // read the value: 6
```

### What is `computed()`?

A **read-only** derived signal. It re-evaluates lazily when its dependencies change.

```typescript
const firstName = signal('John');
const lastName = signal('Doe');
const fullName = computed(() => `${firstName()} ${lastName()}`);

console.log(fullName()); // 'John Doe'
firstName.set('Jane');
console.log(fullName()); // 'Jane Doe'
```

### What is `effect()`?

Runs a side effect whenever the signals it reads change. Automatically tracks dependencies.

```typescript
const theme = signal('light');

effect(() => {
  document.body.className = theme(); // re-runs whenever theme changes
});
```

### What is `linkedSignal()`? (Angular 19+)

A writable signal whose default value is derived from another signal but can also be manually overridden.

```typescript
const options = signal(['A', 'B', 'C']);
const selected = linkedSignal(() => options()[0]); // defaults to first option

selected();       // 'A'
selected.set('B');// overridden manually
options.set(['X', 'Y']); // reset: selected() is now 'X' again
```

### What is `resource()` / `httpResource()`? (Angular 19+)

`resource()` is an async data-loading primitive that integrates with signals. It automatically re-fetches when its `params` signal changes.

```typescript
const postId = signal(1);

// Manual fetch
const post = resource({
  params: postId,
  loader: async ({ params: id }) => {
    const res = await fetch(`/api/posts/${id}`);
    return res.json();
  },
});

// With HttpClient (auto-cancels previous requests)
const postHttp = httpResource<Post>(
  () => `/api/posts/${postId()}`
);

// In template:
// post.value()   — the loaded data
// post.isLoading() — boolean
// post.error()   — error if any
```

### What is the `@let` template syntax? (Angular 18+)

Declares a local variable in the template, computed once per change detection cycle.

```html
@let user = currentUser();
@let greeting = 'Hello, ' + user.name;

<p>{{ greeting }}</p>
<p>Role: {{ user.role }}</p>
```

---

## Routing

### How do you configure routing in Angular?

```typescript
// app.routes.ts
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'users/:id', component: UserDetailComponent },
  { path: '**', component: NotFoundComponent },
];

// app.config.ts
export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes)],
};
```

### What is lazy loading?

Loading feature modules/components only when the user navigates to them — reduces initial bundle size.

```typescript
{
  path: 'admin',
  loadChildren: () => import('./admin/admin.routes').then(m => m.ADMIN_ROUTES),
}
// or for a single component:
{
  path: 'profile',
  loadComponent: () => import('./profile/profile.component').then(m => m.ProfileComponent),
}
```

### How do you read route parameters?

```typescript
@Component({ ... })
export class UserDetailComponent {
  private route = inject(ActivatedRoute);

  userId = this.route.snapshot.paramMap.get('id');

  // OR reactively (if param changes without component recreation):
  userId$ = this.route.paramMap.pipe(map(p => p.get('id')));
}
```

### What is a route guard?

Logic that decides if a route can be activated, deactivated, or loaded.

```typescript
// Functional guard (modern style)
const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  return auth.isLoggedIn() ? true : inject(Router).createUrlTree(['/login']);
};

// Usage
{ path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] }
```

### What is the difference between `RouterModule.forRoot()` and `forChild()`?

- `forRoot()` — used **once** in the root module/config; sets up the router service.
- `forChild()` — used in **feature modules** to add routes without re-creating the router service.

With standalone components and `provideRouter()`, this distinction is mostly handled automatically.

---

## Forms

### What is the difference between Template-driven and Reactive forms?

| | Template-driven | Reactive |
|---|---|---|
| Setup | In HTML with `ngModel` | In TypeScript with `FormControl` |
| Validation | HTML attributes | Validator functions |
| Testability | Harder (requires DOM) | Easy (pure TS) |
| Dynamic fields | Awkward | Straightforward |
| Best for | Simple forms | Complex, dynamic forms |

### Template-driven form example:

```html
<form #f="ngForm" (ngSubmit)="submit(f)">
  <input name="email" [(ngModel)]="email" required email />
  <button [disabled]="f.invalid">Submit</button>
</form>
```

### Reactive form example:

```typescript
export class LoginComponent {
  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', Validators.minLength(8)),
  });

  submit() {
    if (this.form.valid) {
      console.log(this.form.value);
    }
  }
}
```

```html
<form [formGroup]="form" (ngSubmit)="submit()">
  <input formControlName="email" />
  <span *ngIf="form.get('email')?.errors?.['required']">Required</span>
  <button [disabled]="form.invalid">Submit</button>
</form>
```

### What is `FormBuilder`?

A shorthand service to create `FormGroup` / `FormControl` with less boilerplate:

```typescript
export class MyComponent {
  private fb = inject(FormBuilder);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.minLength(8)],
  });
}
```

---

## HTTP & Observables

### How do you make HTTP requests in Angular?

Use `HttpClient` from `@angular/common/http`:

```typescript
@Injectable({ providedIn: 'root' })
export class PostService {
  private http = inject(HttpClient);

  getPosts() {
    return this.http.get<Post[]>('/api/posts');
  }

  createPost(post: Post) {
    return this.http.post<Post>('/api/posts', post);
  }
}
```

Register with `provideHttpClient()` in `app.config.ts`.

### What is an Observable? How does it differ from a Promise?

| | Observable | Promise |
|---|---|---|
| Values | Multiple over time | Single |
| Lazy | Yes (executes on subscribe) | No (executes immediately) |
| Cancellable | Yes (unsubscribe) | No |
| Operators | Rich (RxJS) | Limited |

```typescript
// Promise — fires immediately, one value
const p = fetch('/api/data').then(r => r.json());

// Observable — lazy, cancellable, multiple values possible
const obs$ = this.http.get('/api/data'); // nothing happens yet
const sub = obs$.subscribe(data => console.log(data));
sub.unsubscribe(); // cancels the request
```

### What are common RxJS operators?

```typescript
this.http.get<User[]>('/api/users').pipe(
  map(users => users.filter(u => u.active)),       // transform
  catchError(err => of([])),                        // handle error, return fallback
  tap(data => console.log('fetched', data)),        // side effect, doesn't transform
  debounceTime(300),                                // wait 300ms before emitting
  switchMap(id => this.http.get(`/api/${id}`)),     // cancel prev, switch to new
  takeUntilDestroyed(),                             // auto-unsubscribe on destroy
);
```

### What is the `async` pipe?

Subscribes to an Observable or Promise in the template and automatically unsubscribes on destroy:

```html
<ul>
  @for (user of users$ | async; track user.id) {
    <li>{{ user.name }}</li>
  }
</ul>
```

### What is the difference between `switchMap`, `mergeMap`, `concatMap`, and `exhaustMap`?

| Operator | Behavior |
|---|---|
| `switchMap` | Cancels previous inner observable, starts new one. Use for search/autocomplete. |
| `mergeMap` | Runs all inner observables in parallel. Use for independent requests. |
| `concatMap` | Queues inner observables, runs one at a time in order. Use for sequential operations. |
| `exhaustMap` | Ignores new values while inner observable is still running. Use for login buttons. |

---

## Pipes

### What is a pipe?

A pipe transforms displayed values in templates without changing the underlying data.

```html
{{ price | currency:'USD' }}
{{ date | date:'mediumDate' }}
{{ name | uppercase }}
{{ data | json }}
{{ longText | slice:0:100 }}
```

### What is a pure vs impure pipe?

- **Pure** (default): Only re-runs when the input **reference** changes. Angular can cache results.
- **Impure**: Re-runs on **every change detection cycle**. Use sparingly — can hurt performance.

```typescript
@Pipe({ name: 'filterActive', pure: false }) // impure
export class FilterActivePipe implements PipeTransform {
  transform(items: Item[]) {
    return items.filter(i => i.active);
  }
}
```

### How do you create a custom pipe?

```typescript
@Pipe({ name: 'truncate', standalone: true })
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 50): string {
    return value.length > limit ? value.slice(0, limit) + '…' : value;
  }
}
```

```html
{{ description | truncate:100 }}
```

---

## Content Projection

### What is `<ng-content>`?

It projects content passed from the parent into the component's template (similar to `slots` in Vue/Web Components).

```typescript
// Card component template:
// <div class="card">
//   <ng-content select="[card-header]" />
//   <ng-content />                         <!-- default slot -->
// </div>

// Usage:
// <app-card>
//   <h2 card-header>Title</h2>
//   <p>Body content here</p>
// </app-card>
```

### What is `<ng-content>` fallback? (Angular 18+)

Default content shown when nothing is projected:

```html
<ng-content>
  <span>Default text if nothing is projected</span>
</ng-content>
```

### What is `<ng-template>`?

A template fragment that is not rendered unless explicitly used (via `*ngIf`, `ngTemplateOutlet`, etc.):

```html
<ng-template #loading>
  <p>Loading...</p>
</ng-template>

@if (data) {
  <p>{{ data }}</p>
} @else {
  <ng-template [ngTemplateOutlet]="loading" />
}
```

---

## Performance Optimization

### What are the main techniques to optimize Angular apps?

1. **`OnPush` change detection** — skip checking components whose inputs didn't change.
2. **Lazy loading** — load feature routes only when needed.
3. **`trackBy` / `track`** — help `@for` identify items to avoid re-rendering the whole list.
4. **Pure pipes** — cache transform results.
5. **`async` pipe** — avoids manual subscriptions and ensures cleanup.
6. **Signals** — fine-grained reactivity without Zone.js overhead.
7. **`@defer`** — lazily load a template block.

### What is `track` in `@for`?

Tells Angular how to identify each item so it can reuse DOM nodes instead of recreating them:

```html
@for (user of users; track user.id) {
  <app-user [user]="user" />
}
```

Without `track`, any change to the array re-creates all DOM nodes. With `track user.id`, Angular only updates changed items.

### What is `@defer`? (Angular 17+)

Lazily renders a block of template — the component and its dependencies are only loaded when needed.

```html
@defer (on viewport) {
  <app-heavy-chart />
} @placeholder {
  <p>Chart loading...</p>
} @loading (minimum 500ms) {
  <app-spinner />
} @error {
  <p>Failed to load chart.</p>
}
```

Trigger conditions: `on viewport`, `on idle`, `on interaction`, `on timer(2s)`, `when condition`.

---

## Testing

### What tools does Angular use for testing?

- **Unit tests**: Jasmine (assertions) + Karma (test runner) — traditional. Or **Vitest** (modern, faster).
- **Component tests**: `TestBed` to render and interact with components.
- **E2E tests**: Cypress or Playwright.

### How do you test a component with `TestBed`?

```typescript
describe('UserComponent', () => {
  let fixture: ComponentFixture<UserComponent>;
  let component: UserComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserComponent],  // standalone component
    }).compileComponents();

    fixture = TestBed.createComponent(UserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should display the user name', () => {
    component.name = 'Alice';
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('p');
    expect(el.textContent).toContain('Alice');
  });
});
```

### How do you test a service?

```typescript
describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [UserService, provideHttpClientTesting()],
    });
    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should fetch users', () => {
    service.getUsers().subscribe(users => {
      expect(users.length).toBe(2);
    });

    const req = httpMock.expectOne('/api/users');
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1 }, { id: 2 }]);
  });

  afterEach(() => httpMock.verify());
});
```

### What is the difference between `fixture.detectChanges()` and `ChangeDetectorRef.detectChanges()`?

- `fixture.detectChanges()` — triggers change detection **for the whole fixture** (used in tests).
- `ChangeDetectorRef.detectChanges()` — triggers change detection **for a specific component subtree** (used in production code with `OnPush`).

---

*Last updated: Angular 21*
