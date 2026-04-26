import { Component } from '@angular/core';
import { InfoCardComponent } from './info-card.component';

@Component({
  selector: 'app-ng-content-fallback-demo',
  imports: [InfoCardComponent],
  templateUrl: './ng-content-fallback-demo.component.html',
  styleUrl: './ng-content-fallback-demo.component.scss',
})
export class NgContentFallbackDemoComponent {}
