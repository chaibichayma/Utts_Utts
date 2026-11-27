
import { Component, input } from '@angular/core';

export type KpiVariant =
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'default';

@Component({
  selector: 'app-dashboard-kpi-card',
  standalone: true,
  templateUrl: './dashboard-kpi-card.html',
  styleUrl: './dashboard-kpi-card.css',
})
export class DashboardKpiCard {
  readonly title = input.required<string>();
  readonly value = input.required<string | number>();
  readonly subtitle = input('');
  readonly icon = input('chart');
  readonly trend = input('');
  readonly variant = input<KpiVariant>('default');
  readonly arabicLabel = input('');
}
