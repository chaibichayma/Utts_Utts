
import { Component, input } from '@angular/core';

export interface AllocationItem {
  label: string;
  percentage: number;
  amount: string;
}

@Component({
  selector: 'app-allocation-bar',
  standalone: true,
  templateUrl: './allocation-bar.html',
  styleUrl: './allocation-bar.css',
})
export class AllocationBar {
  readonly title = input('Répartition des sources');
  readonly items = input<AllocationItem[]>([]);
}
