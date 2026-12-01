
import { Component, computed, signal } from '@angular/core';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { InfoAlert } from '../../../../shared/components/info-alert/info-alert';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { InfoNote } from '../../../../shared/components/info-note/info-note';
import { StatCard } from '../../../../shared/components/stat-card/stat-card';
import { TableColumn } from '../../../../core/models/financing.model';


interface RegionalStat {
  label: string;
  value: number | string;
  percentage: number;
  total: number;
}

interface Delegation {
  name: string;
  total: number;
  submitted: number;
  studying: number;
  approved: number;
  refused: number;
}

interface GovernorateData {
  total: number;
  submitted: number;
  studying: number;
  returned: number;
  pending: number;
  approved: number;
  refused: number;
  followed: number;
  recovery: number;
  closed: number;
  requested: string;
  approvedAmount: string;
  reimbursed: string;
  recoveryRate: string;
  delegations: Delegation[];
}

@Component({
  selector: 'app-regional',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    SummaryHeader,
    InfoAlert,
    SelectField,
    DataTable,
    InfoNote,
    StatCard
  ],
  templateUrl: './regional.html',
  styleUrl: './regional.css'
})
export class Regional {

  // FILTERS

  selectedGovernorate = signal('Sfax');
selectedPeriod = signal('Cumul au 01/11/2026');

governorateOptions = [
  'Sfax',
  'Sousse',
  'Monastir',
  'Tunis'
];

periodOptions = [
  'Cumul au 01/11/2026',
  'Octobre 2026',
  'Septembre 2026'
];
  // DEMONSTRATION DATA

  private readonly regionalData: Record<string, GovernorateData> = {

    'Gouvernorat : Sfax': {
      total: 420,
      submitted: 42,
      studying: 63,
      returned: 16,
      pending: 26,
      approved: 84,
      refused: 21,
      followed: 63,
      recovery: 21,
      closed: 84,
      requested: '420 000 DT',
      approvedAmount: '336 000 DT',
      reimbursed: '126 000 DT',
      recoveryRate: '75 %',
      delegations: [
        { name: 'Sfax Ville', total: 150, submitted: 15, studying: 23, approved: 30, refused: 8 },
        { name: 'Sfax Sud', total: 110, submitted: 11, studying: 16, approved: 22, refused: 6 },
        { name: 'Sakiet Ezzit', total: 90, submitted: 9, studying: 14, approved: 18, refused: 4 },
        { name: 'Agareb', total: 70, submitted: 7, studying: 10, approved: 14, refused: 3 }
      ]
    },

    'Gouvernorat : Sousse': {
      total: 300,
      submitted: 30,
      studying: 45,
      returned: 11,
      pending: 19,
      approved: 60,
      refused: 15,
      followed: 45,
      recovery: 15,
      closed: 60,
      requested: '300 000 DT',
      approvedAmount: '240 000 DT',
      reimbursed: '90 000 DT',
      recoveryRate: '75 %',
      delegations: [
        { name: 'Sousse Ville', total: 120, submitted: 12, studying: 18, approved: 24, refused: 6 },
        { name: 'Msaken', total: 80, submitted: 8, studying: 12, approved: 16, refused: 4 },
        { name: 'Hammam Sousse', total: 60, submitted: 6, studying: 9, approved: 12, refused: 3 },
        { name: 'Enfidha', total: 40, submitted: 4, studying: 6, approved: 8, refused: 2 }
      ]
    },

    'Gouvernorat : Monastir': {
      total: 240,
      submitted: 24,
      studying: 36,
      returned: 9,
      pending: 15,
      approved: 48,
      refused: 12,
      followed: 36,
      recovery: 12,
      closed: 48,
      requested: '240 000 DT',
      approvedAmount: '192 000 DT',
      reimbursed: '72 000 DT',
      recoveryRate: '75 %',
      delegations: [
        { name: 'Monastir', total: 100, submitted: 10, studying: 15, approved: 20, refused: 5 },
        { name: 'Moknine', total: 60, submitted: 6, studying: 9, approved: 12, refused: 3 },
        { name: 'Jemmal', total: 50, submitted: 5, studying: 7, approved: 10, refused: 2 },
        { name: 'Teboulba', total: 30, submitted: 3, studying: 5, approved: 6, refused: 2 }
      ]
    },

    'Gouvernorat : Tunis': {
      total: 240,
      submitted: 24,
      studying: 36,
      returned: 9,
      pending: 15,
      approved: 48,
      refused: 12,
      followed: 36,
      recovery: 12,
      closed: 48,
      requested: '240 000 DT',
      approvedAmount: '192 000 DT',
      reimbursed: '72 000 DT',
      recoveryRate: '75 %',
      delegations: [
        { name: 'Bab El Bhar', total: 100, submitted: 10, studying: 15, approved: 20, refused: 5 },
        { name: 'Bab Souika', total: 60, submitted: 6, studying: 9, approved: 12, refused: 3 },
        { name: 'Carthage', total: 50, submitted: 5, studying: 7, approved: 10, refused: 2 },
        { name: 'La Marsa', total: 30, submitted: 3, studying: 5, approved: 6, refused: 2 }
      ]
    }

  };

  // SELECTED GOVERNORATE DATA

  readonly currentData = computed(
    () => this.regionalData[this.selectedGovernorate()] ??
      this.regionalData['Gouvernorat : Sfax']
  );

  readonly totalDossiers = computed(() => this.currentData().total);

  // STATUS CARDS

  readonly statusIndicators = computed(() => {
    const data = this.currentData();

    return [
      { label: 'Saisi', value: data.submitted },
      { label: 'En étude', value: data.studying },
      { label: 'Retourné', value: data.returned },
      { label: 'En attente', value: data.pending },
      { label: 'Accordé', value: data.approved },
      { label: 'Refusé', value: data.refused },
      { label: 'Suivi', value: data.followed },
      { label: 'Recouvrement', value: data.recovery },
      { label: 'Clôturé', value: data.closed }
    ];
  });

  readonly financialIndicators = computed(() => {
    const data = this.currentData();

    return [
      { label: 'Montants demandés', value: data.requested },
      { label: 'Montants approuvés', value: data.approvedAmount },
      { label: 'Montants remboursés', value: data.reimbursed },
      { label: 'Taux de recouvrement', value: data.recoveryRate }
    ];
  });

  

  // DELEGATION TABLE

  readonly delegationColumns: TableColumn[] = [
    { key: 'name', label: 'Délégation' },
    { key: 'total', label: 'Total dossiers', type: 'amount' },
    { key: 'submitted', label: 'Saisi', type: 'amount' },
    { key: 'studying', label: 'En étude', type: 'amount' },
    { key: 'approved', label: 'Accordé', type: 'amount' },
    { key: 'refused', label: 'Refusé', type: 'amount' }
  ];

  readonly delegationRows = computed(
    () => this.currentData().delegations
  );

  // FILTER EVENTS

  onGovernorateChange(value: string): void {
    this.selectedGovernorate.set(value);
  }

  onPeriodChange(value: string): void {
    this.selectedPeriod.set(value);
  }
}
