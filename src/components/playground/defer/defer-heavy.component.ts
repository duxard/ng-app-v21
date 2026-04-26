import { Component } from '@angular/core';

@Component({
  selector: 'app-defer-heavy',
  template: `
    <div class="heavy-box">
      <span class="icon">✅</span>
      <div>
        <strong>Heavy component loaded!</strong>
        <p>In a real app this would be a large, code-split chunk.</p>
      </div>
    </div>
  `,
  styles: [`
    .heavy-box {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      background: #f0fff4;
      border: 1px solid #9ae6b4;
      border-radius: 8px;
    }
    .icon { font-size: 1.5rem; }
    strong { color: #276749; display: block; }
    p { margin: 0.25rem 0 0; font-size: 0.85rem; color: #48bb78; }
  `],
})
export class DeferHeavyComponent {}
