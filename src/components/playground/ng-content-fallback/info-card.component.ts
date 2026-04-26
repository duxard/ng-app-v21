import { Component } from '@angular/core';

@Component({
  selector: 'app-info-card',
  template: `
    <div class="card">
      <div class="card-title">
        <ng-content select="[title]">Untitled Card</ng-content>
      </div>
      <div class="card-body">
        <ng-content>
          <em>No content was provided. This is the fallback.</em>
        </ng-content>
      </div>
    </div>
  `,
  styles: [`
    .card {
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      overflow: hidden;
      font-size: 0.875rem;
    }
    .card-title {
      padding: 0.6rem 1rem;
      background: #f7fafc;
      font-weight: 600;
      color: #2d3748;
      border-bottom: 1px solid #e2e8f0;
    }
    .card-body {
      padding: 0.75rem 1rem;
      color: #4a5568;
      em { color: #a0aec0; }
    }
  `],
})
export class InfoCardComponent {}
