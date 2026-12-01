
import { Component, computed, signal } from '@angular/core';

import { TableColumn } from '../../../../core/models/financing.model';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface RepaymentDossier {
  id: number;
  reference: string;
  beneficiary: string;
  reimbursableAmount: number;
}

interface Installment {
  id: number;
  number: string;
  dueDate: string;
  amountDue: string;
  bailiffFees: string;
  amountPaid: string;
  status: string;
}

@Component({
  selector: 'app-schedules',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    AppButton,
    DataTable,
    FormField,
    SelectField,
    ConfirmationDialog,
  ],
  templateUrl: './schedules.html',
  styleUrl: './schedules.css',
})
export class Schedules {
  readonly dossiers = signal<RepaymentDossier[]>([
    {
      id: 1,
      reference: 'DOS-2026-0148',
      beneficiary: 'Salma Gharbi',
      reimbursableAmount: 12000,
    },
    {
      id: 2,
      reference: 'DOS-2026-0151',
      beneficiary: 'Ahmed Ben Ali',
      reimbursableAmount: 8000,
    },
    {
      id: 3,
      reference: 'DOS-2026-0155',
      beneficiary: 'Nour Hamdi',
      reimbursableAmount: 10000,
    },
  ]);

  readonly selectedDossierId = signal(1);
  readonly installmentCount = signal(60);
  readonly firstRepaymentMonth = signal('2026-06-01');

  readonly installments = signal<Installment[]>([
    {
      id: 1,
      number: '01',
      dueDate: '01/06/2026',
      amountDue: '200 DT',
      bailiffFees: '0 DT',
      amountPaid: '200 DT',
      status: 'Payée',
    },
    {
      id: 2,
      number: '02',
      dueDate: '01/07/2026',
      amountDue: '200 DT',
      bailiffFees: '0 DT',
      amountPaid: '200 DT',
      status: 'Payée',
    },
    {
      id: 3,
      number: '03',
      dueDate: '01/08/2026',
      amountDue: '200 DT',
      bailiffFees: '0 DT',
      amountPaid: '200 DT',
      status: 'Payée',
    },
    {
      id: 4,
      number: '04',
      dueDate: '01/09/2026',
      amountDue: '200 DT',
      bailiffFees: '0 DT',
      amountPaid: '120 DT',
      status: 'Partielle',
    },
    {
      id: 5,
      number: '05',
      dueDate: '01/10/2026',
      amountDue: '200 DT',
      bailiffFees: '0 DT',
      amountPaid: '0 DT',
      status: 'Impayée',
    },
    {
      id: 6,
      number: '06',
      dueDate: '01/11/2026',
      amountDue: '200 DT',
      bailiffFees: '0 DT',
      amountPaid: '0 DT',
      status: 'À venir',
    },
  ]);

  readonly columns: TableColumn[] = [
    { key: 'number', label: 'N°', width: '8%' },
    { key: 'dueDate', label: "DATE D'ÉCHÉANCE", width: '17%' },
    { key: 'amountDue', label: 'MONTANT DÛ', width: '17%' },
    { key: 'bailiffFees', label: "FRAIS D'HUISSIER", width: '17%' },
    { key: 'amountPaid', label: 'MONTANT PAYÉ', width: '17%' },
    { key: 'status', label: 'STATUT', type: 'status', width: '17%' },
  ];

  readonly selectedDossier = computed(() =>
    this.dossiers().find(
      (dossier) => dossier.id === this.selectedDossierId()
    ) ?? this.dossiers()[0]
  );

  readonly paidTotal = computed(() =>
    this.installments().reduce(
      (total, installment) =>
        total + Number(installment.amountPaid.replace(/[^\d.-]/g, '')),
      0
    )
  );

  readonly scheduleSubtitle = computed(() =>
    `${this.installmentCount()} échéances de ${this.formatAmount(
      this.selectedDossier().reimbursableAmount / this.installmentCount()
    )} DT - ${this.formatAmount(this.paidTotal())} DT payés.`
  );

  updateDossier(event: Event): void {
    const id = Number((event.target as HTMLSelectElement).value);

    if (this.dossiers().some((dossier) => dossier.id === id)) {
      this.selectedDossierId.set(id);
    }
  }

  updateInstallmentCount(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);

    if (Number.isInteger(value) && value > 0 && value <= 360) {
      this.installmentCount.set(value);
    }
  }

  updateDossierValue(value: string): void {
  this.selectedDossierId.set(Number(value));
}

updateInstallmentCountValue(value: string): void {
  this.installmentCount.set(Number(value));
}

updateFirstMonthValue(value: string): void {
  this.firstRepaymentMonth.set(value);
}

readonly showGenerateConfirmation = signal(false);

openGenerateConfirmation(): void {
  this.showGenerateConfirmation.set(true);
}

confirmGenerateSchedule(): void {
  this.showGenerateConfirmation.set(false);
  this.generateSchedule();
}

cancelGenerateConfirmation(): void {
  this.showGenerateConfirmation.set(false);
}

  updateFirstMonth(event: Event): void {
    this.firstRepaymentMonth.set(
      (event.target as HTMLInputElement).value
    );
  }

  formatAmount(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
      maximumFractionDigits: 2,
    }).format(amount);
  }

  private formatDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
  }

  private generateInstallments(): Installment[] {
    const dossier = this.selectedDossier();
    const count = this.installmentCount();
    const monthlyAmount = dossier.reimbursableAmount / count;

    const [year, month, day] = this.firstRepaymentMonth()
      .split('-')
      .map(Number);

    if (!year || !month || !day) {
      return [];
    }

    return Array.from({ length: count }, (_, index) => {
      const dueDate = new Date(year, month - 1 + index, day);

      return {
        id: index + 1,
        number: String(index + 1).padStart(2, '0'),
        dueDate: this.formatDate(dueDate),
        amountDue: `${this.formatAmount(monthlyAmount)} DT`,
        bailiffFees: '0 DT',
        amountPaid: '0 DT',
        status: 'À venir',
      };
    });
  }

  generateSchedule(): void {
    if (!this.firstRepaymentMonth() || this.installmentCount() <= 0) {
      return;
    }

    this.installments.set(this.generateInstallments());
  }

  cancel(): void {
    this.selectedDossierId.set(1);
    this.installmentCount.set(60);
    this.firstRepaymentMonth.set('');
  }
}
