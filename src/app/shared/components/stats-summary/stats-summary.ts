
import { Component, input } from '@angular/core';

export interface SummaryStat {
  label: string;
  value: string;
  description?: string;
}

@Component({
  selector: 'app-stats-summary',
  standalone: true,
  templateUrl: './stats-summary.html',
  styleUrl: './stats-summary.css',
})
export class StatsSummary {
  readonly items = input<SummaryStat[]>([]);
  readonly columns = input<2 | 3 | 4>(4);
}
