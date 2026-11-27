
import { Component, computed, signal } from '@angular/core';

import { TableColumn } from '../../../../core/models/financing.model';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { SelectField } from '../../../../shared/components/select-field/select-field';

interface RecoveryCase {
  id: number;
  reference: string;
  beneficiary: string;
  unpaidInstallments: number;
  remainingAmount: number;
  lastAction: string;
  status: string;
  governorate: string;
  campaign: string;
}

interface RecoveryAction {
  id: number;
  date: string;
  actionType: string;
  bailiffFees: string;
  status: string;
}

@Component({
  selector: 'app-recovery-cases',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    AppButton,
    DataTable,
    SelectField,
  ],
  templateUrl: './recovery-cases.html',
  styleUrl: './recovery-cases.css',
})
export class RecoveryCases {
  readonly governorateFilter = signal('Sfax');
  readonly campaignFilter = signal('all');

  readonly selectedCaseId = signal('DOS-2026-0148');

  readonly cases = signal<RecoveryCase[]>([
    {
      id: 1,
      reference: 'DOS-2026-0148',
      beneficiary: 'Salma Gharbi',
      unpaidInstallments: 2,
      remainingAmount: 280,
      lastAction: 'SMS au garant · 09/10/2026',
      status: 'Recouvrement',
      governorate: 'Sfax',
      campaign: 'Artisanat 2026',
    },
    {
      id: 2,
      reference: 'DOS-2024-0091',
      beneficiary: 'Ahmed Ben Ali',
      unpaidInstallments: 1,
      remainingAmount: 150,
      lastAction: 'SMS au bénéficiaire · 06/10/2026',
      status: 'Recouvrement',
      governorate: 'Sfax',
      campaign: 'Agriculture 2025',
    },
    {
      id: 3,
      reference: 'DOS-2025-0034',
      beneficiary: 'Mohamed Jebali',
      unpaidInstallments: 1,
      remainingAmount: 150,
      lastAction: 'Huissier · 22/09/2026',
      status: 'Recouvrement',
      governorate: 'Sfax',
      campaign: 'Petit commerce 2024',
    },
    {
      id: 4,
      reference: 'DOS-2026-0172',
      beneficiary: 'Nour Hamdi',
      unpaidInstallments: 2,
      remainingAmount: 320,
      lastAction: 'SMS au bénéficiaire · 12/10/2026',
      status: 'Recouvrement',
      governorate: 'Sousse',
      campaign: 'Artisanat 2026',
    },
  ]);

  readonly actions = signal<RecoveryAction[]>([
    {
      id: 1,
      date: '02/10/2026',
      actionType: 'SMS au bénéficiaire',
      bailiffFees: '0 DT',
      status: 'Sans effet',
    },
    {
      id: 2,
      date: '09/10/2026',
      actionType: 'SMS au garant',
      bailiffFees: '0 DT',
      status: 'Effectuée',
    },
    {
      id: 3,
      date: '16/10/2026',
      actionType: 'Huissier',
      bailiffFees: '60 DT',
      status: 'Planifiée',
    },
  ]);

  readonly caseColumns: TableColumn[] = [
    { key: 'reference', label: 'N° DE DOSSIER', width: '17%' },
    { key: 'beneficiary', label: 'BÉNÉFICIAIRE', width: '17%' },
    {
      key: 'unpaidInstallments',
      label: 'ÉCHÉANCES IMPAYÉES',
      width: '17%',
    },
    { key: 'remainingAmount', label: 'RESTE DÛ', width: '17%' },
    { key: 'lastAction', label: 'DERNIÈRE ACTION', width: '17%' },
    { key: 'status', label: 'STATUT', type: 'status', width: '15%' },
  ];

  readonly actionColumns: TableColumn[] = [
    { key: 'date', label: 'DATE', width: '25%' },
    { key: 'actionType', label: "TYPE D'ACTION", width: '25%' },
    { key: 'bailiffFees', label: "FRAIS D'HUISSIER", width: '25%' },
    { key: 'status', label: 'STATUT', type: 'status', width: '25%' },
  ];

  readonly governorates = [
    'Toutes les régions',
    'Sfax',
    'Sousse',
    'Tunis',
    'Kairouan',
  ];

  readonly campaigns = [
    'Artisanat 2026',
    'Agriculture 2025',
    'Petit commerce 2024',
  ];

  readonly filteredCases = computed(() =>
    this.cases().filter((item) => {
      const matchesGovernorate =
        this.governorateFilter() === 'Toutes les régions' ||
        item.governorate === this.governorateFilter();

      const matchesCampaign =
        this.campaignFilter() === 'all' ||
        item.campaign === this.campaignFilter();

      return matchesGovernorate && matchesCampaign;
    })
  );

  readonly selectedCase = computed(() =>
    this.cases().find(
      (item) => item.reference === this.selectedCaseId()
    ) ?? this.filteredCases()[0] ?? null
  );

  readonly filteredActions = computed(() => {
    if (this.selectedCaseId() !== 'DOS-2026-0148') {
      return [];
    }

    return this.actions();
  });

  readonly totalRemaining = computed(() =>
    this.filteredCases().reduce(
      (total, item) => total + item.remainingAmount,
      0
    )
  );

  updateGovernorateValue(value: string): void {
  this.governorateFilter.set(value);
}

updateCampaignValue(value: string): void {
  this.campaignFilter.set(value);
}

  readonly caseSubtitle = computed(() =>
    `${this.filteredCases().length} dossiers · ${this.formatAmount(this.totalRemaining())} DT restant dû.`
  );

  readonly actionSubtitle = computed(() =>
    `${this.filteredActions().length} actions.`
  );

  updateGovernorate(event: Event): void {
    this.governorateFilter.set(
      (event.target as HTMLSelectElement).value
    );
    this.selectFirstVisibleCase();
  }

  updateCampaign(event: Event): void {
    this.campaignFilter.set(
      (event.target as HTMLSelectElement).value
    );
    this.selectFirstVisibleCase();
  }

  selectCase(row: object): void {
    const reference = String(
      (row as Record<string, unknown>)['reference'] ?? ''
    );

    if (reference) {
      this.selectedCaseId.set(reference);
    }
  }

  private selectFirstVisibleCase(): void {
    const firstCase = this.filteredCases()[0];
    this.selectedCaseId.set(firstCase?.reference ?? '');
  }

  formatAmount(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
      maximumFractionDigits: 0,
    }).format(amount);
  }

  openCase(): void {
    const selected = this.selectedCase();

    if (!selected) return;

    // À remplacer par la navigation vers la fiche détaillée du dossier.
    console.log('Ouvrir le dossier :', selected.reference);
  }

  cancel(): void {
    this.governorateFilter.set('Sfax');
    this.campaignFilter.set('all');
    this.selectedCaseId.set('DOS-2026-0148');
  }
}
