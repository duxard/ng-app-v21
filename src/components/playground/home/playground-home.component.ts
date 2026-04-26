import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface FeatureCard {
  path: string;
  label: string;
  version: string;
  description: string;
}

@Component({
  selector: 'app-playground-home',
  imports: [RouterLink],
  templateUrl: './playground-home.component.html',
  styleUrl: './playground-home.component.scss',
})
export class PlaygroundHomeComponent {
  readonly features: FeatureCard[] = [
    {
      path: 'signals',
      label: 'Signals',
      version: 'v16',
      description: 'Reactive state primitives: signal(), computed(), and effect().',
    },
    {
      path: 'destroy-ref',
      label: 'DestroyRef',
      version: 'v16',
      description: 'Lifecycle cleanup without implementing OnDestroy.',
    },
    {
      path: 'control-flow',
      label: 'Built-in Control Flow',
      version: 'v17',
      description: 'New @if, @for, @switch template syntax replacing *ngIf and *ngFor.',
    },
    {
      path: 'defer',
      label: '@defer',
      version: 'v17',
      description: 'Declarative lazy loading of template blocks with loading/error states.',
    },
    {
      path: 'signal-inputs',
      label: 'Signal Inputs',
      version: 'v17',
      description: 'Type-safe component inputs as signals using input() and input.required().',
    },
    {
      path: 'signal-outputs',
      label: 'Signal Outputs',
      version: 'v17',
      description: 'Component event emitters using output() instead of EventEmitter.',
    },
    {
      path: 'signal-queries',
      label: 'Signal Queries',
      version: 'v17',
      description: 'Template queries (viewChild, viewChildren) that return signals.',
    },
    {
      path: 'model-signal',
      label: 'model()',
      version: 'v17',
      description: 'Two-way signal binding for custom interactive components.',
    },
    {
      path: 'let',
      label: '@let',
      version: 'v18',
      description: 'Template local variables for storing computed values inline.',
    },
    {
      path: 'ng-content-fallback',
      label: 'ng-content fallback',
      version: 'v18',
      description: 'Default fallback content rendered when no content is projected.',
    },
    {
      path: 'linked-signal',
      label: 'linkedSignal',
      version: 'v19',
      description: 'Writable signal that automatically resets when a source signal changes.',
    },
    {
      path: 'resource',
      label: 'resource() + httpResource()',
      version: 'v19+',
      description: 'Built-in async data fetching with reactive loading and error states.',
    },
  ];
}
