import { Routes } from '@angular/router';
import { PlaygroundComponent } from './playground.component';

export const PLAYGROUND_ROUTES: Routes = [
  {
    path: '',
    component: PlaygroundComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./home/playground-home.component').then(
            (m) => m.PlaygroundHomeComponent
          ),
      },
      {
        path: 'signals',
        loadComponent: () =>
          import('./signals/signals-demo.component').then(
            (m) => m.SignalsDemoComponent
          ),
      },
      {
        path: 'destroy-ref',
        loadComponent: () =>
          import('./destroy-ref/destroy-ref-demo.component').then(
            (m) => m.DestroyRefDemoComponent
          ),
      },
      {
        path: 'control-flow',
        loadComponent: () =>
          import('./control-flow/control-flow-demo.component').then(
            (m) => m.ControlFlowDemoComponent
          ),
      },
      {
        path: 'defer',
        loadComponent: () =>
          import('./defer/defer-demo.component').then(
            (m) => m.DeferDemoComponent
          ),
      },
      {
        path: 'signal-inputs',
        loadComponent: () =>
          import('./signal-inputs/signal-inputs-demo.component').then(
            (m) => m.SignalInputsDemoComponent
          ),
      },
      {
        path: 'signal-outputs',
        loadComponent: () =>
          import('./signal-outputs/signal-outputs-demo.component').then(
            (m) => m.SignalOutputsDemoComponent
          ),
      },
      {
        path: 'signal-queries',
        loadComponent: () =>
          import('./signal-queries/signal-queries-demo.component').then(
            (m) => m.SignalQueriesDemoComponent
          ),
      },
      {
        path: 'model-signal',
        loadComponent: () =>
          import('./model-signal/model-signal-demo.component').then(
            (m) => m.ModelSignalDemoComponent
          ),
      },
      {
        path: 'let',
        loadComponent: () =>
          import('./let/let-demo.component').then((m) => m.LetDemoComponent),
      },
      {
        path: 'ng-content-fallback',
        loadComponent: () =>
          import('./ng-content-fallback/ng-content-fallback-demo.component').then(
            (m) => m.NgContentFallbackDemoComponent
          ),
      },
      {
        path: 'linked-signal',
        loadComponent: () =>
          import('./linked-signal/linked-signal-demo.component').then(
            (m) => m.LinkedSignalDemoComponent
          ),
      },
      {
        path: 'resource',
        loadComponent: () =>
          import('./resource/resource-demo.component').then(
            (m) => m.ResourceDemoComponent
          ),
      },
    ],
  },
];
