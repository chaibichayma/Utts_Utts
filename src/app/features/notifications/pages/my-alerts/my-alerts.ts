import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { TableColumn } from '../../../../core/models/financing.model';

interface AlertRow {
  id: number;
  date: string;
  motif: string;
  message: string;
  statut: 'Non lue' | 'Lue';
}

@Component({
  selector: 'app-my-alerts',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    SummaryHeader,
    SelectField,
    DataTable,
    AppButton,
  ],
  templateUrl: './my-alerts.html',
  styleUrl: './my-alerts.css',
})
export class MyAlerts {
  readonly selectedMotif = signal('Tous les motifs');
  readonly selectedStatus = signal('Toutes');

  readonly motifOptions = [
    'Tous les motifs',
    'Traite à régler (J-7)',
    'Échéance impayée',
    'Demande de modification',
    'Alerte système',
  ];

  readonly statusOptions = [
    'Toutes',
    'Non lue',
    'Lue',
  ];

  readonly alerts = signal<AlertRow[]>([
    {
      id: 1,
      date: '24/10/2026 08:00',
      motif: 'Traite à régler (J-7)',
      message: 'La traite N° 06 du dossier DOS-2026-0148 est à régler le 01/11/2026.',
      statut: 'Non lue',
    },
    {
      id: 2,
      date: '23/10/2026 14:12',
      motif: 'Échéance impayée',
      message: 'L’échéance N° 05 du dossier DOS-2026-0148 est impayée.',
      statut: 'Non lue',
    },
    {
      id: 3,
      date: '20/10/2026 09:30',
      motif: 'Demande de modification',
      message: 'Une demande de modification est en attente sur le dossier DOS-2026-0151.',
      statut: 'Lue',
    },
    {
      id: 4,
      date: '15/10/2026 07:00',
      motif: 'Alerte système',
      message: 'Sauvegarde hebdomadaire terminée.',
      statut: 'Lue',
    },
  ]);

  readonly totalCount = computed(() => this.alerts().length);

  readonly unreadCount = computed(
    () => this.alerts().filter(alert => alert.statut === 'Non lue').length
  );

  readonly filteredAlerts = computed(() => {
    const motif = this.selectedMotif();
    const status = this.selectedStatus();

    return this.alerts().filter(alert => {
      const matchesMotif =
        motif === 'Tous les motifs' || alert.motif === motif;

      const matchesStatus =
        status === 'Toutes' || alert.statut === status;

      return matchesMotif && matchesStatus;
    });
  });

  readonly columns: TableColumn[] = [
  {
    key: 'date',
    label: 'DATE',
    width: '24%',
    sortable: true,
  },
  {
    key: 'motif',
    label: 'MOTIF',
    width: '24%',
    sortable: true,
  },
  {
    key: 'message',
    label: 'MESSAGE',
    width: '40%',
    sortable: false,
  },
  {
    key: 'statut',
    label: 'STATUT',
    type: 'status',
    width: '12%',
    sortable: true,
  },
];

  constructor(private readonly router: Router) {}

  onMotifChange(value: string): void {
    this.selectedMotif.set(value);
  }

  onStatusChange(value: string): void {
    this.selectedStatus.set(value);
  }

  resetFilters(): void {
    this.selectedMotif.set('Tous les motifs');
    this.selectedStatus.set('Toutes');
  }

  markAllAsRead(): void {
    this.alerts.update(alerts =>
      alerts.map(alert => ({
        ...alert,
        statut: 'Lue',
      }))
    );
  }

  cancel(): void {
    this.resetFilters();
    this.router.navigateByUrl('/notifications');
  }
}