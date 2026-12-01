
import { Component, computed, signal } from '@angular/core';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface RecoveryCase {
  reference: string;
  beneficiaire: string;
  echeancesImpayees: number;
  resteDu: number;
  derniereAction: string;
  statut: string;
  gouvernorat: string;
  campagne: string;
}

interface HistoryAction {
  date: string;
  typeAction: string;
  fraisHuissier: number;
  statut: string;
}

@Component({
  selector: 'app-recovery-cases',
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
  templateUrl: './recovery-cases.html',
  styleUrl: './recovery-cases.css'
})
export class RecoveryCases {

  selectedGovernorate = signal('Sfax');
  selectedCampaign = signal('Toutes les campagnes');

  governorateOptions = [
    'Toutes les régions',
    'Sfax',
    'Sousse',
    'Monastir',
    'Tunis'
  ];

  campaignOptions = [
    'Toutes les campagnes',
    'Campagne 2024',
    'Campagne 2025',
    'Campagne 2026'
  ];

  recoveryCases = signal<RecoveryCase[]>([
    {
      reference: 'DOS-2026-0148',
      beneficiaire: 'Salma Gharbi',
      echeancesImpayees: 2,
      resteDu: 280,
      derniereAction: 'SMS au garant · 09/10/2026',
      statut: 'Recouvrement',
      gouvernorat: 'Sfax',
      campagne: 'Campagne 2026'
    },
    {
      reference: 'DOS-2024-0091',
      beneficiaire: 'Ahmed Ben Ali',
      echeancesImpayees: 1,
      resteDu: 150,
      derniereAction: 'SMS au bénéficiaire · 06/10/2026',
      statut: 'Recouvrement',
      gouvernorat: 'Sfax',
      campagne: 'Campagne 2024'
    },
    {
      reference: 'DOS-2025-0034',
      beneficiaire: 'Mohamed Jebali',
      echeancesImpayees: 1,
      resteDu: 150,
      derniereAction: 'Huissier · 22/09/2026',
      statut: 'Recouvrement',
      gouvernorat: 'Sfax',
      campagne: 'Campagne 2025'
    }
  ]);

  historyActions = signal<HistoryAction[]>([
    {
      date: '02/10/2026',
      typeAction: 'SMS au bénéficiaire',
      fraisHuissier: 0,
      statut: 'Sans effet'
    },
    {
      date: '09/10/2026',
      typeAction: 'SMS au garant',
      fraisHuissier: 0,
      statut: 'Effectuée'
    },
    {
      date: '16/10/2026',
      typeAction: 'Huissier',
      fraisHuissier: 60,
      statut: 'Planifiée'
    }
  ]);

  selectedCase = signal('DOS-2026-0148');

  filteredCases = computed(() => {
    return this.recoveryCases().filter(item => {
      const governorateMatch =
        this.selectedGovernorate() === 'Toutes les régions' ||
        item.gouvernorat === this.selectedGovernorate();

      const campaignMatch =
        this.selectedCampaign() === 'Toutes les campagnes' ||
        item.campagne === this.selectedCampaign();

      return governorateMatch && campaignMatch;
    });
  });

  totalRemaining = computed(() =>
    this.filteredCases().reduce((total, item) => total + item.resteDu, 0)
  );

  casesDescription = computed(() =>
    `${this.filteredCases().length} dossiers · ${this.totalRemaining()} DT restant dû.`
  );

  historyDescription = computed(() =>
    `${this.historyActions().length} actions.`
  );

  caseColumns = [
    { key: 'reference', label: 'N° DE DOSSIER' },
    { key: 'beneficiaire', label: 'BÉNÉFICIAIRE' },
    { key: 'echeancesImpayees', label: 'ÉCHÉANCES IMPAYÉES' },
    { key: 'resteDu', label: 'RESTE DÛ', type: 'amount' as const },
    { key: 'derniereAction', label: 'DERNIÈRE ACTION' },
    { key: 'statut', label: 'STATUT', type: 'status' as const }
  ];

  historyColumns = [
    { key: 'date', label: 'DATE' },
    { key: 'typeAction', label: 'TYPE D’ACTION' },
    { key: 'fraisHuissier', label: 'FRAIS D’HUISSIER', type: 'amount' as const },
    { key: 'statut', label: 'STATUT', type: 'status' as const }
  ];

  caseRows = computed(() =>
    this.filteredCases().map(item => ({
      reference: item.reference,
      beneficiaire: item.beneficiaire,
      echeancesImpayees: item.echeancesImpayees,
      resteDu: item.resteDu,
      derniereAction: item.derniereAction,
      statut: item.statut
    }))
  );

  onGovernorateChange(value: string): void {
    this.selectedGovernorate.set(value);
  }

  onCampaignChange(value: string): void {
    this.selectedCampaign.set(value);
  }

  openDossier(): void {
    alert(`Dossier sélectionné : ${this.selectedCase()}`);
  }
  
  // ========================================
// CONFIRMATION OUVERTURE DU DOSSIER
// ========================================

readonly showOpenConfirmation = signal(false);

openOpenConfirmation(): void {
  this.showOpenConfirmation.set(true);
}

confirmOpenDossier(): void {
  this.showOpenConfirmation.set(false);
  this.openDossier();
}

cancelOpenConfirmation(): void {
  this.showOpenConfirmation.set(false);
}

  cancel(): void {
    this.selectedGovernorate.set('Sfax');
    this.selectedCampaign.set('Toutes les campagnes');
  }
}
