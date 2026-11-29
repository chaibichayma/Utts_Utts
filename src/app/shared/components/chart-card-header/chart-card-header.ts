
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-chart-card-header',
  standalone: true,
  templateUrl: './chart-card-header.html',
  styleUrl: './chart-card-header.css',
})
export class ChartCardHeader {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly arabicLabel = input('');
  readonly helpText = input('');
}
