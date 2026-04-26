import { Component, signal } from '@angular/core';
import { DeferHeavyComponent } from './defer-heavy.component';

@Component({
  selector: 'app-defer-demo',
  imports: [DeferHeavyComponent],
  templateUrl: './defer-demo.component.html',
  styleUrl: './defer-demo.component.scss',
})
export class DeferDemoComponent {
  timerStarted = signal(false);

  startTimer() {
    this.timerStarted.set(true);
  }
}
