
import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { TableColumn } from '../../../../core/models/financing.model';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface StatusHistoryRow {
  ancienStatut: string;
  nouveauStatut: string;
  motif: string;
  utilisateur: string;
  date: string;
}

@Component({
  selector: 'app-status-history',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    SummaryHeader,
    SelectField,
    ReadonlyField,
    DataTable,
    AppButton,
    ConfirmationDialog,
  ],
  templateUrl: './status-history.html',
  styleUrl: './status-history.css',
})
export class StatusHistory {

  constructor(private readonly router: Router) {}

  // DOSSIERS DISPONIBLES

  readonly dossierOptions = [
    'DOS-2026-0148 · Salma Gharbi',
    'DOS-2026-0139 · Samia Ferchichi',
    'DOS-2026-0151 · Meriem Ben Amor',
  ];

  readonly selectedDossier = signal(
    'DOS-2026-0148 · Salma Gharbi'
  );

  // STATUT ACTUEL

  readonly currentStatus = computed(() => {
    const dossier = this.selectedDossier();

    if (dossier.includes('0148')) return 'Suivi';
    if (dossier.includes('0139')) return 'En étude';
    if (dossier.includes('0151')) return 'Accordé';

    return '—';
  });

  // COLONNES DU TABLEAU

  readonly historyColumns: TableColumn[] = [
    {
      key: 'ancienStatut',
      label: 'ANCIEN STATUT',
      width: '20%',
      sortable: false,
    },
    {
      key: 'nouveauStatut',
      label: 'NOUVEAU STATUT',
      width: '20%',
      type: 'status',
      sortable: false,
    },
    {
      key: 'motif',
      label: 'MOTIF',
      width: '20%',
      sortable: false,
    },
    {
      key: 'utilisateur',
      label: 'UTILISATEUR',
      width: '20%',
      sortable: false,
    },
    {
      key: 'date',
      label: 'DATE',
      width: '20%',
      sortable: false,
    },
  ];

  // HISTORIQUE FICTIF

  private readonly historyData: Record<string, StatusHistoryRow[]> = {
    'DOS-2026-0148': [
      {
        ancienStatut: '—',
        nouveauStatut: 'Saisi',
        motif: 'Création du dossier',
        utilisateur: 'Meriem Ben Amor',
        date: '20/04/2026 09:14',
      },
      {
        ancienStatut: 'Saisi',
        nouveauStatut: 'En étude',
        motif: "Transmis à l’administrateur central",
        utilisateur: 'Meriem Ben Amor',
        date: '24/04/2026 16:02',
      },
      {
        ancienStatut: 'En étude',
        nouveauStatut: 'Retourné',
        motif: 'Justificatif de domicile manquant',
        utilisateur: 'Hatem Zribi',
        date: '28/04/2026 11:40',
      },
      {
        ancienStatut: 'Retourné',
        nouveauStatut: 'En étude',
        motif: 'Complément reçu',
        utilisateur: 'Meriem Ben Amor',
        date: '05/05/2026 10:25',
      },
      {
        ancienStatut: 'En étude',
        nouveauStatut: 'Accordé',
        motif: 'Accord sur le montant proposé',
        utilisateur: 'Hatem Zribi',
        date: '12/05/2026 15:08',
      },
      {
        ancienStatut: 'Accordé',
        nouveauStatut: 'Suivi',
        motif: 'Convention signée',
        utilisateur: 'Hatem Zribi',
        date: '20/05/2026 09:30',
      },
    ],

    'DOS-2026-0139': [
      {
        ancienStatut: '—',
        nouveauStatut: 'Saisi',
        motif: 'Création du dossier',
        utilisateur: 'Meriem Ben Amor',
        date: '18/04/2026 10:00',
      },
      {
        ancienStatut: 'Saisi',
        nouveauStatut: 'En étude',
        motif: 'Dossier transmis pour étude',
        utilisateur: 'Hatem Zribi',
        date: '22/04/2026 14:30',
      },
    ],

    'DOS-2026-0151': [
      {
        ancienStatut: '—',
        nouveauStatut: 'Saisi',
        motif: 'Création du dossier',
        utilisateur: 'Meriem Ben Amor',
        date: '25/04/2026 08:45',
      },
      {
        ancienStatut: 'Saisi',
        nouveauStatut: 'En étude',
        motif: 'Dossier complet',
        utilisateur: 'Hatem Zribi',
        date: '28/04/2026 11:00',
      },
      {
        ancienStatut: 'En étude',
        nouveauStatut: 'Accordé',
        motif: 'Décision favorable',
        utilisateur: 'Hatem Zribi',
        date: '10/05/2026 15:20',
      },
    ],
  };

  // HISTORIQUE DU DOSSIER SÉLECTIONNÉ

  readonly historyRows = computed(() => {
    const reference = this.selectedDossier().split(' · ')[0];

    return this.historyData[reference] ?? [];
  });

  // CHANGEMENT DE DOSSIER

  onDossierChange(value: string): void {
    this.selectedDossier.set(value);
  }

  // ACTIONS

  cancel(): void {
    this.router.navigateByUrl('/validation');
  }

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

  exportHistory(): void {
    const rows = this.historyRows();

    const header = [
      'Ancien statut',
      'Nouveau statut',
      'Motif',
      'Utilisateur',
      'Date',
    ];

    const csvRows = rows.map(row => [
      row.ancienStatut,
      row.nouveauStatut,
      row.motif,
      row.utilisateur,
      row.date,
    ]);

    const csv = [header, ...csvRows]
      .map(row =>
        row.map(value => `"${value.replace(/"/g, '""')}"`).join(';')
      )
      .join('\n');

    const blob = new Blob(
      ['\uFEFF' + csv],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `historique_${this.selectedDossier().split(' · ')[0]}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  }
}
