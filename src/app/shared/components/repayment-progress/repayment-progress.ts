import { Component, input } from '@angular/core';

@Component({
  selector: 'app-repayment-progress',
  standalone: true,
  templateUrl: './repayment-progress.html',
  styleUrl: './repayment-progress.css',
})
export class RepaymentProgress {
  readonly value = input<number | null>(null);
  readonly note = input('');
}