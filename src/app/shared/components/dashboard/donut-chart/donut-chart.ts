
import { Component, computed, input } from '@angular/core';

export interface DonutChartItem {
  label: string;
  value: number;
  color: string;
}

@Component({
  selector: 'app-donut-chart',
  standalone: true,
  templateUrl: './donut-chart.html',
  styleUrl: './donut-chart.css',
})
export class DonutChart {
  readonly items = input.required<DonutChartItem[]>();
  readonly centerValue = input('0');
  readonly centerLabel = input('');
  readonly size = input(150);
  readonly strokeWidth = input(20);

  readonly circumference = computed(
    () => 2 * Math.PI * 50
  );

  readonly segments = computed(() => {
    const total = this.items().reduce(
      (sum, item) => sum + Math.max(0, item.value),
      0
    );

    let offset = 0;

    return this.items().map(item => {
      const percentage = total > 0
        ? Math.max(0, item.value) / total * 100
        : 0;

      const length =
        this.circumference() * percentage / 100;

      const segment = {
        ...item,
        percentage,
        dashArray: `${length} ${this.circumference() - length}`,
        dashOffset: -offset,
      };

      offset += length;

      return segment;
    });
  });

  formatPercentage(value: number): string {
    return `${Math.round(value)} %`;
  }
}
