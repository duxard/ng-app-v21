import { Component, signal } from '@angular/core';

type Season = 'spring' | 'summer' | 'autumn' | 'winter';

@Component({
  selector: 'app-control-flow-demo',
  templateUrl: './control-flow-demo.component.html',
  styleUrl: './control-flow-demo.component.scss',
})
export class ControlFlowDemoComponent {
  showDetails = signal(false);
  items = signal(['Angular', 'React', 'Vue', 'Svelte']);
  season = signal<Season>('summer');

  readonly seasons: Season[] = ['spring', 'summer', 'autumn', 'winter'];

  toggleDetails() {
    this.showDetails.update((v) => !v);
  }

  addItem() {
    this.items.update((list) => [...list, `Item ${list.length + 1}`]);
  }

  clearItems() {
    this.items.set([]);
  }
}
