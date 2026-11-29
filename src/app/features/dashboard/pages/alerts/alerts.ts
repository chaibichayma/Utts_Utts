import { Component, computed, signal } from '@angular/core';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { InfoAlert } from '../../../../shared/components/info-alert/info-alert';
import { InfoNote } from '../../../../shared/components/info-note/info-note';

import { TableColumn } from '../../../../core/models/financing.model';

interface AlertRecord {
  id: number;
  dossier: string;
  beneficiaire: string;
  echeance?: string;
  datePrevue?: string;
  montant?: string;
  delai?: string;
  gouvernorat?: string;
  retard?: string;
  actionLabel: string;
}

@Component({
  selector: 'app-alerts',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    SummaryHeader,
    SelectField,
    FormField,
    DataTable,
    AppButton,
    InfoAlert,
    InfoNote,
  ],
  templateUrl: './alerts.html',
  styleUrl: './alerts.css',
})
export class Alerts {

  // DATE DE RÉFÉRENCE

  readonly referenceDate = signal('2026-11-01');

  readonly formattedReferenceDate = computed(() => {
    const date = new Date(`${this.referenceDate()}T00:00:00`);

    return new Intl.DateTimeFormat('fr-FR').format(date);
  });

  // FILTRE GOUVERNORAT

  readonly selectedGovernorate = signal(
    'Tous les gouvernorats du jeu fictif'
  );

  readonly governorateOptions = [
    'Tous les gouvernorats du jeu fictif',
    'Tunis',
    'Sfax',
    'Sousse',
  ];

  // DONNÉES : ÉCHÉANCES IMPAYÉES

  readonly unpaidInstallments = signal<AlertRecord[]>([
    {
      id: 1,
      dossier: 'DOS-2026-0148',
      beneficiaire: 'Salma Gharbi',
      echeance: '15/10/2026',
      montant: '450 DT',
      delai: '17 jours',
      gouvernorat: 'Tunis',
      actionLabel: 'Relancer',
    },
    {
      id: 2,
      dossier: 'DOS-2026-0123',
      beneficiaire: 'Mohamed Jebali',
      echeance: '20/10/2026',
      montant: '600 DT',
      delai: '12 jours',
      gouvernorat: 'Sfax',
      actionLabel: 'Relancer',
    },
    {
      id: 3,
      dossier: 'DOS-2026-0106',
      beneficiaire: 'Amel Mansour',
      echeance: '25/10/2026',
      montant: '300 DT',
      delai: '7 jours',
      gouvernorat: 'Sousse',
      actionLabel: 'Relancer',
    },
  ]);

  // DONNÉES : TRAITES À VENIR

  readonly upcomingPayments = signal<AlertRecord[]>([
    {
      id: 4,
      dossier: 'DOS-2026-0184',
      beneficiaire: 'Ahmed Ben Ali',
      echeance: '02/11/2026',
      montant: '225 DT',
      delai: 'J-1',
      gouvernorat: 'Tunis',
      actionLabel: 'Relancer',
    },
    {
      id: 5,
      dossier: 'DOS-2026-0208',
      beneficiaire: 'Fatma Trabelsi',
      echeance: '04/11/2026',
      montant: '180 DT',
      delai: 'J-3',
      gouvernorat: 'Sfax',
      actionLabel: 'Relancer',
    },
    {
      id: 6,
      dossier: 'DOS-2026-0227',
      beneficiaire: 'Sana Jebali',
      echeance: '07/11/2026',
      montant: '240 DT',
      delai: 'J-6',
      gouvernorat: 'Sousse',
      actionLabel: 'Relancer',
    },
  ]);

  // DONNÉES : VISITES EN RETARD

  readonly delayedVisits = signal<AlertRecord[]>([
    {
      id: 7,
      dossier: 'DOS-2026-0092',
      beneficiaire: 'Noura Ben Salem',
      datePrevue: '20/10/2026',
      gouvernorat: 'Tunis',
      retard: '12 jours',
      actionLabel: 'Relancer',
    },
    {
      id: 8,
      dossier: 'DOS-2026-0117',
      beneficiaire: 'Karim Ayadi',
      datePrevue: '22/10/2026',
      gouvernorat: 'Sfax',
      retard: '10 jours',
      actionLabel: 'Relancer',
    },
    {
      id: 9,
      dossier: 'DOS-2026-0136',
      beneficiaire: 'Leila Saïdi',
      datePrevue: '24/10/2026',
      gouvernorat: 'Sousse',
      retard: '8 jours',
      actionLabel: 'Relancer',
    },
  ]);

  // FILTRAGE

  private filterByGovernorate(records: AlertRecord[]): AlertRecord[] {
    const governorate = this.selectedGovernorate();

    if (governorate === 'Tous les gouvernorats du jeu fictif') {
      return records;
    }

    return records.filter(
      record => record.gouvernorat === governorate
    );
  }

  readonly filteredUnpaid = computed(() =>
    this.filterByGovernorate(this.unpaidInstallments())
  );

  readonly filteredUpcoming = computed(() =>
    this.filterByGovernorate(this.upcomingPayments())
  );

  readonly filteredVisits = computed(() =>
    this.filterByGovernorate(this.delayedVisits())
  );

  // COMPTEURS

  readonly unpaidCount = computed(() => this.filteredUnpaid().length);
  readonly upcomingCount = computed(() => this.filteredUpcoming().length);
  readonly visitsCount = computed(() => this.filteredVisits().length);

  readonly totalCount = computed(
    () =>
      this.unpaidCount() +
      this.upcomingCount() +
      this.visitsCount()
  );

  readonly summaryMessage = computed(
    () =>
      `${this.totalCount()} éléments à relancer · ` +
      `${this.unpaidCount()} échéances impayées · ` +
      `${this.upcomingCount()} traites à venir · ` +
      `${this.visitsCount()} visites en retard`
  );

  // COLONNES DES TABLEAUX

  readonly installmentColumns: TableColumn[] = [
    { key: 'dossier', label: 'DOSSIER', width: '17%', sortable: false },
    { key: 'beneficiaire', label: 'BÉNÉFICIAIRE', width: '17%', sortable: false },
    { key: 'echeance', label: 'ÉCHÉANCE', width: '17%', sortable: false },
    { key: 'montant', label: 'MONTANT', width: '17%', sortable: false },
    { key: 'delai', label: 'DÉLAI', width: '17%', sortable: false },
    { key: 'actionLabel', label: 'ACTION', type: 'action', width: '15%', sortable: false },
  ];

  readonly upcomingColumns: TableColumn[] = [
    { key: 'dossier', label: 'DOSSIER', width: '17%', sortable: false },
    { key: 'beneficiaire', label: 'BÉNÉFICIAIRE', width: '17%', sortable: false },
    { key: 'echeance', label: 'ÉCHÉANCE', width: '17%', sortable: false },
    { key: 'montant', label: 'MONTANT', width: '17%', sortable: false },
    { key: 'delai', label: 'DÉLAI', width: '17%', sortable: false },
    { key: 'actionLabel', label: 'ACTION', type: 'action', width: '15%', sortable: false },
  ];

  readonly visitColumns: TableColumn[] = [
    { key: 'dossier', label: 'DOSSIER', width: '17%', sortable: false },
    { key: 'beneficiaire', label: 'BÉNÉFICIAIRE', width: '17%', sortable: false },
    { key: 'datePrevue', label: 'DATE PRÉVUE', width: '17%', sortable: false },
    { key: 'gouvernorat', label: 'GOUVERNORAT', width: '17%', sortable: false },
    { key: 'retard', label: 'RETARD', width: '17%', sortable: false },
    { key: 'actionLabel', label: 'ACTION', type: 'action', width: '15%', sortable: false },
  ];

  // INTERACTIONS

  readonly actionMessage = signal('');

  onGovernorateChange(value: string): void {
    this.selectedGovernorate.set(value);
    this.actionMessage.set('');
  }

  onReferenceDateChange(value: string): void {
    this.referenceDate.set(value);
  }

  onRelancer(row: object): void {
    const record = row as AlertRecord;

    this.actionMessage.set(
      `Relance de démonstration pour le dossier ${record.dossier}. Aucun message n'a été envoyé.`
    );
  }
}