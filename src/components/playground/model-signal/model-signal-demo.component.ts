import { Component, signal } from '@angular/core';
import { CounterInputComponent } from './counter-input.component';

@Component({
  selector: 'app-model-signal-demo',
  imports: [CounterInputComponent],
  templateUrl: './model-signal-demo.component.html',
  styleUrl: './model-signal-demo.component.scss',
})
export class ModelSignalDemoComponent {
  parentValue = signal(3);

  resetToTen() {
    this.parentValue.set(10);
  }
}
