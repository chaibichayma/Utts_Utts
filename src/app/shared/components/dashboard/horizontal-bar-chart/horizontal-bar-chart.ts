
import { Component, computed, input } from '@angular/core';
import { RepaymentProgress } from
  '../../../../shared/components/repayment-progress/repayment-progress';

export interface HorizontalBarItem {
  label: string;
  value: number;
  color?: string;
}

@Component({
  selector: 'app-horizontal-bar-chart',
  standalone: true,
  imports: [RepaymentProgress],
  templateUrl: './horizontal-bar-chart.html',
  styleUrl: './horizontal-bar-chart.css',
})
export class HorizontalBarChart {
  readonly items = input.required<HorizontalBarItem[]>();
  readonly maxValue = input<number | null>(null);
  readonly valueSuffix = input('');
  readonly barColor = input('#285c40');

  readonly calculatedMax = computed(() => {
    const maximum = Math.max(
      0,
      ...this.items().map(item => item.value)
    );

    return this.maxValue() ?? Math.max(maximum, 1);
  });

  getWidth(value: number): number {
    return Math.min(
      100,
      Math.max(0, value / this.calculatedMax() * 100)
    );
  }
}
