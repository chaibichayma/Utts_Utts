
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

interface VisitRow {
  id: number;
  dossier: string;
  plannedDate: string;
  realizationDate: string;
  status: string;
  progress: string;
  recommendation: string;
}

@Component({
  selector: 'app-visit-history',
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
  templateUrl: './visit-history.html',
  styleUrl: './visit-history.css',
})
export class VisitHistory {

  constructor(private readonly router: Router) {}

  // ========================================
  // FILTRES
  // ========================================

  readonly dossierOptions = [
    'DOS-2026-0148 · Salma Gharbi',
    'DOS-2026-0139 · Mohamed Jebali',
    'DOS-2026-0151 · Ahmed Ben Ali',
  ];

  readonly selectedDossier = signal(
    'DOS-2026-0148 · Salma Gharbi'
  );

  readonly statusOptions = [
    'Tous les statuts',
    'Réalisée',
    'Reportée',
    'Annulée',
    'Planifiée',
  ];

  readonly selectedStatus = signal('Tous les statuts');

  // ========================================
  // DONNÉES DES VISITES
  // ========================================

  readonly visits = signal<VisitRow[]>([
    {
      id: 1,
      dossier: 'DOS-2026-0148 · Salma Gharbi',
      plannedDate: '20/07/2026',
      realizationDate: '21/07/2026',
      status: 'Réalisée',
      progress: '65 %',
      recommendation: 'Formation',
    },
    {
      id: 2,
      dossier: 'DOS-2026-0148 · Salma Gharbi',
      plannedDate: '20/09/2026',
      realizationDate: '—',
      status: 'Reportée',
      progress: '—',
      recommendation: '—',
    },
    {
      id: 3,
      dossier: 'DOS-2026-0148 · Salma Gharbi',
      plannedDate: '20/05/2026',
      realizationDate: '—',
      status: 'Annulée',
      progress: '—',
      recommendation: '—',
    },
    {
      id: 4,
      dossier: 'DOS-2026-0148 · Salma Gharbi',
      plannedDate: '20/11/2026',
      realizationDate: '—',
      status: 'Planifiée',
      progress: '—',
      recommendation: '—',
    },
  ]);

  // ========================================
  // COLONNES DU TABLEAU
  // ========================================

  readonly visitColumns: TableColumn[] = [
    {
      key: 'plannedDate',
      label: 'DATE PRÉVUE',
      width: '20%',
      sortable: false,
    },
    {
      key: 'realizationDate',
      label: 'DATE DE RÉALISATION',
      width: '20%',
      sortable: false,
    },
    {
      key: 'status',
      label: 'STATUT',
      width: '20%',
      type: 'status',
      sortable: false,
    },
    {
      key: 'progress',
      label: 'AVANCEMENT',
      width: '20%',
      sortable: false,
    },
    {
      key: 'recommendation',
      label: 'RECOMMANDATION',
      width: '20%',
      sortable: false,
    },
  ];

  // ========================================
  // FILTRAGE DES VISITES
  // ========================================

  readonly filteredVisits = computed(() => {
    return this.visits().filter(visit => {
      const matchesDossier =
        visit.dossier === this.selectedDossier();

      const matchesStatus =
        this.selectedStatus() === 'Tous les statuts' ||
        visit.status === this.selectedStatus();

      return matchesDossier && matchesStatus;
    });
  });

  readonly showExportConfirmation = signal(false);

openExportConfirmation(): void {
  this.showExportConfirmation.set(true);
}

confirmExportHistory(): void {
  this.showExportConfirmation.set(false);
  this.exportHistory();
}

cancelExportConfirmation(): void {
  this.showExportConfirmation.set(false);
}

  // ========================================
  // LIGNES DU TABLEAU
  // ========================================

  readonly tableRows = computed(() =>
    this.filteredVisits().map(visit => ({
      ...visit,
    }))
  );

  // ========================================
  // TITRE DYNAMIQUE
  // ========================================

  readonly tableTitle = computed(() => {
    const dossierReference =
      this.selectedDossier().split(' · ')[0];

    return `Visites du dossier ${dossierReference}`;
  });

  readonly visitCount = computed(() =>
    `${this.filteredVisits().length} visites.`
  );

  // ========================================
  // CHANGEMENT DES FILTRES
  // ========================================

  onDossierChange(value: string): void {
    this.selectedDossier.set(value);
  }

  onStatusChange(value: string): void {
    this.selectedStatus.set(value);
  }

  // ========================================
  // ANNULER
  // ========================================

  cancel(): void {
    this.router.navigateByUrl('/field-monitoring/planning');
  }

  // ========================================
  // EXPORTER L'HISTORIQUE
  // ========================================

  exportHistory(): void {
    const rows = this.filteredVisits();

    if (rows.length === 0) {
      alert('Aucune visite à exporter.');
      return;
    }

    const headers = [
      'Date prévue',
      'Date de réalisation',
      'Statut',
      'Avancement',
      'Recommandation',
    ];

    const csvRows = rows.map(visit => [
      visit.plannedDate,
      visit.realizationDate,
      visit.status,
      visit.progress,
      visit.recommendation,
    ]);

    const csvContent = [
      headers,
      ...csvRows,
    ]
      .map(row =>
        row.map(value =>
          `"${String(value).replace(/"/g, '""')}"`
        ).join(';')
      )
      .join('\n');

    const blob = new Blob(
      ['\uFEFF' + csvContent],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'historique_des_visites.csv';
    link.click();

    URL.revokeObjectURL(url);
  }
}
