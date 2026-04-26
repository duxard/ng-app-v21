import { Component, signal } from '@angular/core';
import { SignalOutputChildComponent } from './signal-output-child.component';

@Component({
  selector: 'app-signal-outputs-demo',
  imports: [SignalOutputChildComponent],
  templateUrl: './signal-outputs-demo.component.html',
  styleUrl: './signal-outputs-demo.component.scss',
})
export class SignalOutputsDemoComponent {
  receivedEvents = signal<string[]>([]);

  onGreet(message: string) {
    this.receivedEvents.update((log) => [
      `${new Date().toLocaleTimeString()}: "${message}"`,
      ...log.slice(0, 4),
    ]);
  }
}
