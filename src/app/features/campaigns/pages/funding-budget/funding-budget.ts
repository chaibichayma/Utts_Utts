
import { Component, computed, signal } from '@angular/core';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface FundingBudgetRecord {
  ligneFinancement: string;
  type: string;
  montantGlobal: number;
  campagne: string;
}

@Component({
  selector: 'app-funding-budget',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    SummaryHeader,
    SelectField,
    FormField,
    DataTable,
    AppButton,
    ConfirmationDialog,
  ],
  templateUrl: './funding-budget.html',
  styleUrl: './funding-budget.css'
})
export class FundingBudget {

  // CAMPAGNE
  selectedCampaign = signal('Artisanat 2026');

  campaignOptions = [
    'Artisanat 2026',
    'Artisanat 2027',
    'Programme agricole 2026',
    'Programme entrepreneuriat 2026'
  ];

  // LIGNE DE FINANCEMENT
  selectedFundingLine = signal('Prêt sans intérêt');

  fundingLineOptions = [
    'Prêt sans intérêt',
    'Subvention',
    'Financement hybride'
  ];

  // MONTANT
  globalAmount = signal('400000');

  // DONNÉES INITIALES
  budgets = signal<FundingBudgetRecord[]>([
    {
      ligneFinancement: 'Prêt sans intérêt',
      type: 'Remboursable',
      montantGlobal: 400000,
      campagne: 'Artisanat 2026'
    },
    {
      ligneFinancement: 'Subvention',
      type: 'Non remboursable',
      montantGlobal: 150000,
      campagne: 'Artisanat 2026'
    },
    {
      ligneFinancement: 'Financement hybride',
      type: 'Hybride',
      montantGlobal: 250000,
      campagne: 'Artisanat 2026'
    }
  ]);

  // TYPES DE FINANCEMENT
  private readonly fundingTypes: Record<string, string> = {
    'Prêt sans intérêt': 'Remboursable',
    'Subvention': 'Non remboursable',
    'Financement hybride': 'Hybride'
  };

  // BUDGETS DE LA CAMPAGNE SÉLECTIONNÉE
  campaignBudgets = computed(() =>
    this.budgets().filter(
      budget => budget.campagne === this.selectedCampaign()
    )
  );

  // TOTAL
  totalBudget = computed(() =>
    this.campaignBudgets().reduce(
      (total, budget) => total + budget.montantGlobal,
      0
    )
  );

  budgetDescription = computed(() =>
    `Total : ${this.totalBudget().toLocaleString('fr-FR')} DT.`
  );

  // COLONNES DU TABLEAU
  budgetColumns = [
    { key: 'ligneFinancement', label: 'LIGNE DE FINANCEMENT' },
    { key: 'type', label: 'TYPE' },
    { key: 'montantGlobal', label: 'MONTANT GLOBAL', type: 'amount' as const }
  ];

  budgetRows = computed(() =>
    this.campaignBudgets().map(budget => ({
      ligneFinancement: budget.ligneFinancement,
      type: budget.type,
      montantGlobal: budget.montantGlobal
    }))
  );

  // CONFIRMATION D'ENREGISTREMENT
showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSaveBudget(): void {
  this.showSaveConfirmation.set(false);
  this.saveBudget();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

get formattedAmount(): string {
  return Number(this.globalAmount()).toLocaleString('fr-FR');
}

  // ÉVÉNEMENTS
  onCampaignChange(value: string): void {
    this.selectedCampaign.set(value);
  }

  onFundingLineChange(value: string): void {
    this.selectedFundingLine.set(value);

    const existingBudget = this.campaignBudgets().find(
      budget => budget.ligneFinancement === value
    );

    this.globalAmount.set(
      existingBudget ? String(existingBudget.montantGlobal) : ''
    );
  }

  onAmountChange(value: string): void {
    this.globalAmount.set(value);
  }

  // ENREGISTRER LE BUDGET
  saveBudget(): void {
    const amount = Number(this.globalAmount());

    if (!this.selectedCampaign() || !this.selectedFundingLine() || !this.globalAmount().trim()) {
      alert('Veuillez remplir tous les champs.');
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      alert('Veuillez saisir un montant supérieur à zéro.');
      return;
    }

    const line = this.selectedFundingLine();
    const campaign = this.selectedCampaign();
    const type = this.fundingTypes[line];

    this.budgets.update(currentBudgets => {
      const exists = currentBudgets.some(
        budget =>
          budget.campagne === campaign &&
          budget.ligneFinancement === line
      );

      if (exists) {
        return currentBudgets.map(budget =>
          budget.campagne === campaign &&
          budget.ligneFinancement === line
            ? { ...budget, montantGlobal: amount, type }
            : budget
        );
      }

      return [
        ...currentBudgets,
        {
          ligneFinancement: line,
          type,
          montantGlobal: amount,
          campagne: campaign
        }
      ];
    });

    alert('Budget enregistré avec succès.');
  }

  // ANNULER
  cancel(): void {
    this.selectedCampaign.set('Artisanat 2026');
    this.selectedFundingLine.set('Prêt sans intérêt');
    this.globalAmount.set('400000');
  }
}
