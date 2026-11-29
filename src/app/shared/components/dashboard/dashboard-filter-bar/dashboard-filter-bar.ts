
import { Component, input, output } from '@angular/core';

export interface DashboardFilterOption {
  label: string;
  value: string;
}

export interface DashboardFilter {
  key: string;
  label: string;
  value: string;
  options: DashboardFilterOption[];
}

@Component({
  selector: 'app-dashboard-filter-bar',
  standalone: true,
  templateUrl: './dashboard-filter-bar.html',
  styleUrl: './dashboard-filter-bar.css',
})
export class DashboardFilterBar {

  readonly filters = input.required<DashboardFilter[]>();

  readonly filterChange = output<{
    key: string;
    value: string;
  }>();

  onChange(key: string, event: Event): void {
    const value = (event.target as HTMLSelectElement).value;

    this.filterChange.emit({
      key,
      value,
    });
  }
}
