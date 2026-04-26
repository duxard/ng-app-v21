import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  path: string;
  label: string;
}

interface NavGroup {
  version: string;
  items: NavItem[];
}

@Component({
  selector: 'app-playground',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './playground.component.html',
  styleUrl: './playground.component.scss',
})
export class PlaygroundComponent {
  readonly navGroups: NavGroup[] = [
    {
      version: 'v16',
      items: [
        { path: 'signals', label: 'Signals' },
        { path: 'destroy-ref', label: 'DestroyRef' },
      ],
    },
    {
      version: 'v17',
      items: [
        { path: 'control-flow', label: 'Control Flow' },
        { path: 'defer', label: '@defer' },
        { path: 'signal-inputs', label: 'Signal Inputs' },
        { path: 'signal-outputs', label: 'Signal Outputs' },
        { path: 'signal-queries', label: 'Signal Queries' },
        { path: 'model-signal', label: 'model()' },
      ],
    },
    {
      version: 'v18',
      items: [
        { path: 'let', label: '@let' },
        { path: 'ng-content-fallback', label: 'ng-content fallback' },
      ],
    },
    {
      version: 'v19+',
      items: [
        { path: 'linked-signal', label: 'linkedSignal' },
        { path: 'resource', label: 'resource()' },
      ],
    },
  ];
}
