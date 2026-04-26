import { Component, output } from '@angular/core';

@Component({
  selector: 'app-signal-output-child',
  template: `
    <div class="child-box">
      <p>Child component — click a button to emit an event to the parent:</p>
      <div class="btns">
        <button (click)="greet.emit('Hello!')">Emit "Hello!"</button>
        <button (click)="greet.emit('Hi there!')">Emit "Hi there!"</button>
        <button (click)="greet.emit('Goodbye!')">Emit "Goodbye!"</button>
      </div>
    </div>
  `,
  styles: [`
    .child-box {
      padding: 1rem;
      background: #fffbeb;
      border: 1px solid #fbd38d;
      border-radius: 6px;
      font-size: 0.875rem;
    }
    p { margin: 0 0 0.75rem; color: #744210; }
    .btns { display: flex; gap: 0.5rem; flex-wrap: wrap; }
    button {
      padding: 0.4rem 0.8rem;
      border: 1px solid #f6ad55;
      border-radius: 5px;
      background: #fff;
      cursor: pointer;
      font-size: 0.8rem;
      color: #744210;
      &:hover { background: #fefcbf; }
    }
  `],
})
export class SignalOutputChildComponent {
  greet = output<string>();
}
