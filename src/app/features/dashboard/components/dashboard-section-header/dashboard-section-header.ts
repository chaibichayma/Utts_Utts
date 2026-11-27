
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-dashboard-section-header',
  standalone: true,
  templateUrl: './dashboard-section-header.html',
  styleUrl: './dashboard-section-header.css',
})
export class DashboardSectionHeader {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly arabic = input('');
  readonly rightLabel = input('');
}
