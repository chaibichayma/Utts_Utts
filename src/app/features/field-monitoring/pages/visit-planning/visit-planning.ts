
import { Component, computed, signal } from '@angular/core';

import { TableColumn } from '../../../../core/models/financing.model';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface VisitDossier {
  id: number;
  reference: string;
  beneficiary: string;
  campaign: string;
  frequency: number;
}

interface PlannedVisit {
  id: number;
  plannedDate: string;
  dossier: string;
  beneficiary: string;
  campaign: string;
  frequency: string;
  status: string;
}

@Component({
  selector: 'app-visit-planning',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    AppButton,
    DataTable,
    SelectField,
    FormField,
    ConfirmationDialog,
  ],
  templateUrl: './visit-planning.html',
  styleUrl: './visit-planning.css',
})
export class VisitPlanning {
  readonly dossiers = signal<VisitDossier[]>([
    {
      id: 1,
      reference: 'DOS-2026-0148',
      beneficiary: 'Salma Gharbi',
      campaign: 'Artisanat 2026',
      frequency: 60,
    },
    {
      id: 2,
      reference: 'DOS-2026-0151',
      beneficiary: 'Ahmed Ben Ali',
      campaign: 'Services 2026',
      frequency: 60,
    },
    {
      id: 3,
      reference: 'DOS-2024-0091',
      beneficiary: 'Ahmed Ben Ali',
      campaign: 'Agriculture 2025',
      frequency: 45,
    },
    {
      id: 4,
      reference: 'DOS-2025-0034',
      beneficiary: 'Mohamed Jebali',
      campaign: 'Petit commerce 2024',
      frequency: 60,
    },
  ]);

  readonly selectedDossierId = signal(1);
  readonly plannedDate = signal('2026-11-20');
  readonly selectedStatus = signal('Planifiée');

  readonly visits = signal<PlannedVisit[]>([
    {
      id: 1,
      plannedDate: '20/09/2026',
      dossier: 'DOS-2026-0148',
      beneficiary: 'Salma Gharbi',
      campaign: 'Artisanat 2026',
      frequency: '60 jours',
      status: 'Reportée',
    },
    {
      id: 2,
      plannedDate: '20/11/2026',
      dossier: 'DOS-2026-0148',
      beneficiary: 'Salma Gharbi',
      campaign: 'Artisanat 2026',
      frequency: '60 jours',
      status: 'Planifiée',
    },
    {
      id: 3,
      plannedDate: '05/11/2026',
      dossier: 'DOS-2024-0091',
      beneficiary: 'Ahmed Ben Ali',
      campaign: 'Agriculture 2025',
      frequency: '45 jours',
      status: 'Planifiée',
    },
    {
      id: 4,
      plannedDate: '12/11/2026',
      dossier: 'DOS-2025-0034',
      beneficiary: 'Mohamed Jebali',
      campaign: 'Petit commerce 2024',
      frequency: '60 jours',
      status: 'Planifiée',
    },
  ]);

  readonly columns: TableColumn[] = [
    { key: 'plannedDate', label: 'DATE PRÉVUE', width: '17%' },
    { key: 'dossier', label: 'DOSSIER', width: '17%' },
    { key: 'beneficiary', label: 'BÉNÉFICIAIRE', width: '17%' },
    { key: 'campaign', label: 'CAMPAGNE', width: '17%' },
    { key: 'frequency', label: 'FRÉQUENCE', width: '17%' },
    { key: 'status', label: 'STATUT', type: 'status', width: '15%' },
  ];

  readonly selectedDossier = computed(
    () =>
      this.dossiers().find(
        (dossier) => dossier.id === this.selectedDossierId()
      ) ?? this.dossiers()[0]
  );

  readonly visitCount = computed(() => this.visits().length);

  updateDossierValue(value: string): void {
  this.selectedDossierId.set(Number(value));
}

updateDateValue(value: string): void {
  this.plannedDate.set(value);
}

readonly showPlanConfirmation = signal(false);

openPlanConfirmation(): void {
  this.showPlanConfirmation.set(true);
}

confirmPlanVisit(): void {
  this.showPlanConfirmation.set(false);
  this.planVisit();
}

cancelPlanConfirmation(): void {
  this.showPlanConfirmation.set(false);
}

updateStatusValue(value: string): void {
  this.selectedStatus.set(value);
}

  updateDossier(event: Event): void {
    const id = Number((event.target as HTMLSelectElement).value);

    if (this.dossiers().some((dossier) => dossier.id === id)) {
      this.selectedDossierId.set(id);
    }
  }

  updateDate(event: Event): void {
    this.plannedDate.set((event.target as HTMLInputElement).value);
  }

  updateStatus(event: Event): void {
    this.selectedStatus.set((event.target as HTMLSelectElement).value);
  }

  private formatDate(date: string): string {
    if (!date) return '';

    const [year, month, day] = date.split('-');
    return `${day}/${month}/${year}`;
  }

  planVisit(): void {
    const date = this.plannedDate();
    const dossier = this.selectedDossier();

    if (!date || !dossier) return;

    const newVisit: PlannedVisit = {
      id: Math.max(0, ...this.visits().map((visit) => visit.id)) + 1,
      plannedDate: this.formatDate(date),
      dossier: dossier.reference,
      beneficiary: dossier.beneficiary,
      campaign: dossier.campaign,
      frequency: `${dossier.frequency} jours`,
      status: this.selectedStatus(),
    };

    this.visits.update((items) => [...items, newVisit]);
    this.resetForm();
  }

  resetForm(): void {
    this.selectedDossierId.set(1);
    this.plannedDate.set('');
    this.selectedStatus.set('Planifiée');
  }

  cancel(): void {
    this.resetForm();
  }
}
