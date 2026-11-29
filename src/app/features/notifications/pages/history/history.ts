import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';

import { TableColumn } from '../../../../core/models/financing.model';

interface SendingRecord {
  id: number;
  date: string;
  canal: string;
  destinataire: string;
  destinataireType: 'Bénéficiaire' | 'Garant';
  motif: string;
  message: string;
  statut: 'Envoyé' | 'Échec' | 'En attente';
}

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    SummaryHeader,
    SelectField,
    DataTable,
    AppButton,
  ],
  templateUrl: './history.html',
  styleUrl: './history.css',
})
export class History {

  // FILTERS

  readonly selectedCanal = signal('Tous');
  readonly selectedDestinataire = signal('Bénéficiaires et garants');
  readonly selectedStatut = signal('Tous les statuts');

  readonly canalOptions = [
    'Tous',
    'SMS',
    'E-mail',
  ];

  readonly destinataireOptions = [
    'Bénéficiaires et garants',
    'Bénéficiaires',
    'Garants',
  ];

  readonly statutOptions = [
    'Tous les statuts',
    'Envoyé',
    'Échec',
    'En attente',
  ];

  // DATA

  readonly sendingRecords = signal<SendingRecord[]>([
    {
      id: 1,
      date: '24/10/2026 08:00',
      canal: 'SMS',
      destinataire: 'Salma Gharbi (bénéficiaire)',
      destinataireType: 'Bénéficiaire',
      motif: 'Traite à régler (J-7)',
      message: 'Votre traite N° 06 est à régler le 01/11/2026.',
      statut: 'Envoyé',
    },
    {
      id: 2,
      date: '09/10/2026 10:15',
      canal: 'SMS',
      destinataire: 'Mourad Gharbi (garant)',
      destinataireType: 'Garant',
      motif: 'Échéance impayée',
      message: 'L’échéance N° 05 de Salma Gharbi est impayée.',
      statut: 'Envoyé',
    },
    {
      id: 3,
      date: '02/10/2026 10:15',
      canal: 'SMS',
      destinataire: 'Salma Gharbi (bénéficiaire)',
      destinataireType: 'Bénéficiaire',
      motif: 'Échéance impayée',
      message: 'Votre échéance N° 05 est impayée.',
      statut: 'Échec',
    },
    {
      id: 4,
      date: '01/10/2026 08:00',
      canal: 'E-mail',
      destinataire: 'Ahmed Ben Ali (bénéficiaire)',
      destinataireType: 'Bénéficiaire',
      motif: 'Traite à régler (J-7)',
      message: 'Votre traite N° 22 est à régler le 08/10/2026.',
      statut: 'Envoyé',
    },
    {
      id: 5,
      date: '25/10/2026 08:00',
      canal: 'SMS',
      destinataire: 'Mohamed Jebali (bénéficiaire)',
      destinataireType: 'Bénéficiaire',
      motif: 'Échéance impayée',
      message: 'Votre échéance N° 11 est impayée.',
      statut: 'En attente',
    },
  ]);

  // COUNTS

  readonly totalCount = computed(
    () => this.filteredRecords().length
  );

  // FILTERED DATA

  readonly filteredRecords = computed(() => {
    const canal = this.selectedCanal();
    const destinataire = this.selectedDestinataire();
    const statut = this.selectedStatut();

    return this.sendingRecords().filter(record => {
      const matchesCanal =
        canal === 'Tous' || record.canal === canal;

      const matchesDestinataire =
        destinataire === 'Bénéficiaires et garants' ||
        record.destinataireType === destinataire.slice(0, -1);

      const matchesStatut =
        statut === 'Tous les statuts' ||
        record.statut === statut;

      return matchesCanal && matchesDestinataire && matchesStatut;
    });
  });

  // TABLE COLUMNS

  readonly columns: TableColumn[] = [
    {
      key: 'date',
      label: "DATE D'ENVOI",
      width: '16%',
      sortable: false,
    },
    {
      key: 'canal',
      label: 'CANAL',
      width: '10%',
      sortable: false,
    },
    {
      key: 'destinataire',
      label: 'DESTINATAIRE',
      width: '17%',
      sortable: false,
    },
    {
      key: 'motif',
      label: 'MOTIF',
      width: '16%',
      sortable: false,
    },
    {
      key: 'message',
      label: 'MESSAGE',
      width: '25%',
      sortable: false,
    },
    {
      key: 'statut',
      label: 'STATUT',
      type: 'status',
      width: '16%',
      sortable: false,
    },
  ];

  constructor(private readonly router: Router) {}

  // FILTER EVENTS

  onCanalChange(value: string): void {
    this.selectedCanal.set(value);
  }

  onDestinataireChange(value: string): void {
    this.selectedDestinataire.set(value);
  }

  onStatutChange(value: string): void {
    this.selectedStatut.set(value);
  }

  // RESET FILTERS

  resetFilters(): void {
    this.selectedCanal.set('Tous');
    this.selectedDestinataire.set('Bénéficiaires et garants');
    this.selectedStatut.set('Tous les statuts');
  }

  cancel(): void {
    this.resetFilters();
    this.router.navigateByUrl('/notifications');
  }

  // EXPORT CSV

  exportJournal(): void {
    const headers = [
      "Date d'envoi",
      'Canal',
      'Destinataire',
      'Motif',
      'Message',
      'Statut',
    ];

    const rows = this.filteredRecords().map(record => [
      record.date,
      record.canal,
      record.destinataire,
      record.motif,
      record.message,
      record.statut,
    ]);

    const escapeCSV = (value: string): string =>
      `"${value.replace(/"/g, '""')}"`;

    const csvContent = [
      headers,
      ...rows,
    ]
      .map(row => row.map(escapeCSV).join(';'))
      .join('\r\n');

    const blob = new Blob(
      ['\uFEFF' + csvContent],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'journal-des-envois.csv';
    link.click();

    URL.revokeObjectURL(url);
  }
}