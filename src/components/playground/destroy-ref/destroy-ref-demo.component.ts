import { Component, OnInit, signal, inject, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';

@Component({
  selector: 'app-destroy-ref-demo',
  templateUrl: './destroy-ref-demo.component.html',
  styleUrl: './destroy-ref-demo.component.scss',
})
export class DestroyRefDemoComponent implements OnInit {
  readonly #destroyRef = inject(DestroyRef);

  ticks = signal(0);

  constructor() {
    this.#destroyRef.onDestroy(() => {
      // This runs when the component is destroyed (e.g. navigating away).
      // We can't update signals here after destroy, so we just log to console.
      console.log('[DestroyRef] onDestroy callback fired — component destroyed');
    });
  }

  ngOnInit() {
    interval(1000)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe(() => this.ticks.update((v) => v + 1));
  }
}
