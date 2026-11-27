
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-chart-card',
  standalone: true,
  templateUrl: './chart-card.html',
  styleUrl: './chart-card.css',
})
export class ChartCard {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly arabicLabel = input('');
  readonly helpText = input('');
  readonly minHeight = input('240px');
}
