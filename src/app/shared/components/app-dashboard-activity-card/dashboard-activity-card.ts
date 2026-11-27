import { Component, input } from '@angular/core';

@Component({
  selector: 'app-dashboard-activity-card',
  standalone: true,
  templateUrl: './dashboard-activity-card.html',
  styleUrl: './dashboard-activity-card.css',
})
export class DashboardActivityCard {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly icon = input('');
  readonly iconClass = input('');
  readonly arabic = input('');
  readonly badge = input('');
  readonly badgeClass = input('');
}