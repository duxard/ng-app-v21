import { Component, signal, computed, effect } from '@angular/core';

@Component({
  selector: 'app-signals-demo',
  templateUrl: './signals-demo.component.html',
  styleUrl: './signals-demo.component.scss',
})
export class SignalsDemoComponent {
  count = signal(0);
  doubled = computed(() => this.count() * 2);
  effectLog = signal<string[]>([]);

  constructor() {
    effect(() => {
      const val = this.count();
      this.effectLog.update((log) => [
        `count → ${val} (doubled: ${val * 2})`,
        ...log.slice(0, 4),
      ]);
    });
  }

  increment() {
    this.count.update((v) => v + 1);
  }

  decrement() {
    this.count.update((v) => v - 1);
  }

  reset() {
    this.count.set(0);
  }
}
