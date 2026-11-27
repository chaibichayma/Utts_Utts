import { Component, input } from '@angular/core';

export interface RepaymentInstallment {
  number: number;
  date: string;
  amount: number;
  status: string;
}

@Component({
  selector: 'app-repayment-schedule',
  standalone: true,
  templateUrl: './repayment-schedule.html',
  styleUrl: './repayment-schedule.css',
})
export class RepaymentSchedule {
  readonly installments = input<RepaymentInstallment[]>([]);
  readonly totalAmount = input(0);
  readonly previewCount = input(5);

  readonly title = input('Échéancier généré');
  readonly subtitle = input('Aperçu des échéances de remboursement.');

  formatAmount(value: number): string {
    return new Intl.NumberFormat('fr-FR', {
      maximumFractionDigits: 2,
    }).format(value) + ' DT';
  }

  get visibleInstallments(): RepaymentInstallment[] {
    return this.installments().slice(0, this.previewCount());
  }

  get remainingCount(): number {
    return Math.max(
      0,
      this.installments().length - this.previewCount()
    );
  }
}