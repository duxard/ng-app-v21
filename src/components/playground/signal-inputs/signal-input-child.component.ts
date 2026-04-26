import { Component, input, computed } from '@angular/core';

@Component({
  selector: 'app-signal-input-child',
  template: `
    <div class="child-box">
      <p><strong>name</strong> (optional, default "World"): <em>{{ name() }}</em></p>
      <p><strong>count</strong> (required): <em>{{ count() }}</em></p>
      <p><strong>doubled</strong> (computed from count): <em>{{ doubled() }}</em></p>
    </div>
  `,
  styles: [`
    .child-box {
      padding: 0.75rem 1rem;
      background: #f7fafc;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      font-size: 0.875rem;
      p { margin: 0.2rem 0; }
      em { color: #3182ce; font-style: normal; font-weight: 600; }
    }
  `],
})
export class SignalInputChildComponent {
  name = input<string>('World');      // optional with default
  count = input.required<number>();   // required — will throw if not passed

  doubled = computed(() => this.count() * 2);
}
