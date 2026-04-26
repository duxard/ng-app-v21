import { Component, input } from '@angular/core';

@Component({
  selector: 'app-query-item',
  template: `<span class="item-chip">{{ label() }}</span>`,
  styles: [`
    .item-chip {
      display: inline-block;
      padding: 0.25rem 0.6rem;
      background: #ebf8ff;
      color: #2b6cb0;
      border-radius: 4px;
      font-size: 0.8rem;
      font-weight: 500;
    }
  `],
})
export class QueryItemComponent {
  label = input.required<string>();
}
