import { Component, computed, input } from '@angular/core';

export interface FundingItem {
  label: string;
  percentage: number;
}

@Component({
  selector: 'app-funding-distribution',
  standalone: true,
  templateUrl: './funding-distribution.html',
  styleUrl: './funding-distribution.css',
})
export class FundingDistribution {
  readonly totalAmount = input(0);
  readonly items = input<FundingItem[]>([]);

  readonly totalPercentage = computed(() =>
    this.items().reduce((total, item) => total + item.percentage, 0)
  );

  readonly calculatedItems = computed(() =>
    this.items().map(item => ({
      ...item,
      amount: this.totalAmount() * item.percentage / 100,
    }))
  );

  formatAmount(value: number): string {
    return new Intl.NumberFormat('fr-FR', {
      maximumFractionDigits: 2,
    }).format(value) + ' DT';
  }
}