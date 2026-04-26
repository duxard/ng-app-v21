import { Component, signal, viewChild, viewChildren, ElementRef, computed } from '@angular/core';
import { QueryItemComponent } from './query-item.component';

@Component({
  selector: 'app-signal-queries-demo',
  imports: [QueryItemComponent],
  templateUrl: './signal-queries-demo.component.html',
  styleUrl: './signal-queries-demo.component.scss',
})
export class SignalQueriesDemoComponent {
  items = signal(['Alpha', 'Beta', 'Gamma', 'Delta']);

  // viewChild by template reference variable
  titleRef = viewChild<ElementRef>('titleRef');

  // viewChildren by component type — returns a Signal<readonly QueryItemComponent[]>
  itemComponents = viewChildren(QueryItemComponent);

  // Derived info strings — update automatically as signals change
  viewChildInfo = computed(() => {
    const el = this.titleRef()?.nativeElement;
    return el ? `tagName: ${el.tagName}, text: "${el.textContent.trim()}"` : 'not yet available';
  });

  viewChildrenInfo = computed(
    () =>
      `${this.itemComponents().length} instances: ${this.itemComponents()
        .map((c) => c.label())
        .join(', ')}`
  );

  addItem() {
    this.items.update((list) => [...list, `Item ${list.length + 1}`]);
  }
}
