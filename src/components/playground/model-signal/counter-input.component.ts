import { Component, model } from '@angular/core';

@Component({
  selector: 'app-counter-input',
  template: `
    <div class="counter-input">
      <button (click)="decrement()">−</button>
      <span class="val">{{ value() }}</span>
      <button (click)="increment()">+</button>
    </div>
  `,
  styles: [`
    .counter-input {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.4rem 0.75rem;
      border: 1px solid #cbd5e0;
      border-radius: 8px;
      background: #fff;
    }
    .val {
      font-size: 1.25rem;
      font-weight: 700;
      min-width: 2rem;
      text-align: center;
      color: #2d3748;
    }
    button {
      padding: 0.2rem 0.5rem;
      border: none;
      background: none;
      cursor: pointer;
      font-size: 1.1rem;
      color: #4a5568;
      &:hover { color: #2b6cb0; }
    }
  `],
})
export class CounterInputComponent {
  value = model<number>(0);  // two-way signal binding

  increment() { this.value.update((v) => v + 1); }
  decrement() { this.value.update((v) => v - 1); }
}
