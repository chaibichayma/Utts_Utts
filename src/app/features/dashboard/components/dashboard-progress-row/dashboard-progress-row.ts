
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-dashboard-progress-row',
  standalone: true,
  templateUrl: './dashboard-progress-row.html',
  styleUrl: './dashboard-progress-row.css',
})
export class DashboardProgressRow {
  readonly title = input.required<string>();
  readonly amount = input.required<string>();
  readonly percentage = input.required<number>();
}
