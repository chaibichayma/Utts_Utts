
import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { TableColumn } from '../../../../core/models/financing.model';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface UnpaidItem {
  id: number;
  dossier: string;
  beneficiaire: string;
  type: string;
  numero: string;
  date: string;
  montantDu: number;
  resteDu: number;
  statut: string;
  campagne: string;
}

@Component({
  selector: 'app-unpaid',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    SummaryHeader,
    SelectField,
    DataTable,
    AppButton,
    ConfirmationDialog,
  ],
  templateUrl: './unpaid.html',
  styleUrl: './unpaid.css',
})
export class Unpaid {

  constructor(private readonly router: Router) {}

  // ========================================
  // FILTRES
  // ========================================

  readonly campaignOptions = [
    'Toutes les campagnes',
    'Artisanat 2026',
    'Initiative 2026',
    'Initiative 2025',
    'Initiative 2024',
  ];

  readonly typeOptions = [
    'Échéances et traites',
    'Échéances',
    'Traites',
  ];

  readonly statusOptions = [
    'Tous les statuts',
    'Impayée',
    'Partielle',
  ];

  readonly selectedCampaign = signal('Toutes les campagnes');
  readonly selectedType = signal('Échéances et traites');
  readonly selectedStatus = signal('Tous les statuts');

  onCampaignChange(value: string): void {
    this.selectedCampaign.set(value);
  }

  onTypeChange(value: string): void {
    this.selectedType.set(value);
  }

  onStatusChange(value: string): void {
    this.selectedStatus.set(value);
  }

  // ========================================
  // DONNÉES DES IMPAYÉS
  // ========================================

  readonly unpaidItems = signal<UnpaidItem[]>([
    {
      id: 1,
      dossier: 'DOS-2026-0148',
      beneficiaire: 'Salma Gharbi',
      type: 'Échéance',
      numero: '04',
      date: '01/09/2026',
      montantDu: 200,
      resteDu: 80,
      statut: 'Partielle',
      campagne: 'Artisanat 2026',
    },
    {
      id: 2,
      dossier: 'DOS-2026-0148',
      beneficiaire: 'Salma Gharbi',
      type: 'Échéance',
      numero: '05',
      date: '01/10/2026',
      montantDu: 200,
      resteDu: 200,
      statut: 'Impayée',
      campagne: 'Artisanat 2026',
    },
    {
      id: 3,
      dossier: 'DOS-2024-0091',
      beneficiaire: 'Ahmed Ben Ali',
      type: 'Échéance',
      numero: '22',
      date: '01/09/2026',
      montantDu: 150,
      resteDu: 150,
      statut: 'Impayée',
      campagne: 'Initiative 2024',
    },
    {
      id: 4,
      dossier: 'DOS-2025-0034',
      beneficiaire: 'Mohamed Jebali',
      type: 'Traite',
      numero: '11',
      date: '15/09/2026',
      montantDu: 250,
      resteDu: 150,
      statut: 'Partielle',
      campagne: 'Initiative 2025',
    },
  ]);

  // ========================================
  // FILTRAGE
  // ========================================

  readonly filteredItems = computed(() => {
    return this.unpaidItems().filter(item => {

      const matchesCampaign =
        this.selectedCampaign() === 'Toutes les campagnes' ||
        item.campagne === this.selectedCampaign();

      const matchesType =
        this.selectedType() === 'Échéances et traites' ||
        item.type === this.selectedType().slice(0, -1);

      const matchesStatus =
        this.selectedStatus() === 'Tous les statuts' ||
        item.statut === this.selectedStatus();

      return matchesCampaign && matchesType && matchesStatus;
    });
  });

  // ========================================
  // STATISTIQUES
  // ========================================

  readonly unpaidCount = computed(() =>
    this.filteredItems().length
  );

  readonly totalRemaining = computed(() =>
    this.filteredItems().reduce(
      (total, item) => total + item.resteDu,
      0
    )
  );

  readonly summaryDescription = computed(() =>
    `${this.unpaidCount()} impayés · ${
      this.totalRemaining().toLocaleString('fr-FR')
    } DT restant dû.`
  );

  // ========================================
  // COLONNES DU TABLEAU
  // ========================================

  readonly unpaidColumns: TableColumn[] = [
    {
      key: 'dossier',
      label: 'DOSSIER',
      width: '13%',
      sortable: false,
    },
    {
      key: 'beneficiaire',
      label: 'BÉNÉFICIAIRE',
      width: '13%',
      sortable: false,
    },
    {
      key: 'type',
      label: 'TYPE',
      width: '12%',
      sortable: false,
    },
    {
      key: 'numero',
      label: 'N°',
      width: '12%',
      sortable: false,
    },
    {
      key: 'date',
      label: 'DATE',
      width: '12%',
      sortable: false,
    },
    {
      key: 'montantDu',
      label: 'MONTANT DÛ',
      type: 'amount',
      width: '12%',
      sortable: false,
    },
    {
      key: 'resteDu',
      label: 'RESTE DÛ',
      type: 'amount',
      width: '12%',
      sortable: false,
    },
    {
      key: 'statut',
      label: 'STATUT',
      type: 'status',
      width: '14%',
      sortable: false,
    },
  ];

  readonly tableRows = computed(() =>
  this.filteredItems().map(item => ({
    ...item,
    montantDu: item.montantDu,
    resteDu: item.resteDu,
  }))
);

readonly showReminderConfirmation = signal(false);

openReminderConfirmation(): void {
  this.showReminderConfirmation.set(true);
}

confirmLaunchReminder(): void {
  this.showReminderConfirmation.set(false);
  this.launchReminder();
}

cancelReminderConfirmation(): void {
  this.showReminderConfirmation.set(false);
}

  // ========================================
  // ACTIONS
  // ========================================

  cancel(): void {
    this.router.navigateByUrl('/reimbursements/schedules');
  }

  launchReminder(): void {
    if (this.filteredItems().length === 0) {
      alert('Aucun impayé à relancer.');
      return;
    }

    alert(
      `Relance préparée pour ${this.filteredItems().length} impayé(s).`
    );
  }
}
