
import { Component, computed, input } from '@angular/core';

export interface BarChartItem {
  label: string;
  value: number;
  color?: string;
}

@Component({
  selector: 'app-bar-chart',
  standalone: true,
  templateUrl: './bar-chart.html',
  styleUrl: './bar-chart.css',
})
export class BarChart {
  readonly items = input.required<BarChartItem[]>();
  readonly maxValue = input<number | null>(null);
  readonly valueSuffix = input('');
  readonly barColor = input('#32684a');

  readonly calculatedMax = computed(() => {
    const maximum = Math.max(
      0,
      ...this.items().map(item => item.value)
    );

    return this.maxValue() ?? Math.max(maximum, 1);
  });

  getBarHeight(value: number): number {
    return Math.min(
      100,
      Math.max(0, value / this.calculatedMax() * 100)
    );
  }
}
