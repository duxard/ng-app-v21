import { Component, signal } from '@angular/core';
import { SignalInputChildComponent } from './signal-input-child.component';

@Component({
  selector: 'app-signal-inputs-demo',
  imports: [SignalInputChildComponent],
  templateUrl: './signal-inputs-demo.component.html',
  styleUrl: './signal-inputs-demo.component.scss',
})
export class SignalInputsDemoComponent {
  parentName = signal('Angular');
  parentCount = signal(5);

  incrementCount() {
    this.parentCount.update((v) => v + 1);
  }
}
