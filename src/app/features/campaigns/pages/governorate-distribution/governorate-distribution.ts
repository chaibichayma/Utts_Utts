
import { Component, computed, signal } from '@angular/core';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface GovernorateAllocation {
  governorat: string;
  montantAffecte: number;
  campagne: string;
  ligneFinancement: string;
}

@Component({
  selector: 'app-governorate-distribution',
  standalone: true,
  imports: [
    PageHeader,
    ConfirmationDialog,
    AppCard,
    SummaryHeader,
    SelectField,
    FormField,
    DataTable,
    AppButton
  ],
  templateUrl: './governorate-distribution.html',
  styleUrl: './governorate-distribution.css'
})
export class GovernorateDistribution {

  // CAMPAGNES
  selectedCampaign = signal('Artisanat 2026');

  campaignOptions = [
    'Artisanat 2026',
    'Artisanat 2027',
    'Programme agricole 2026',
    'Programme entrepreneuriat 2026'
  ];

  // LIGNES DE FINANCEMENT
  selectedFundingLine = signal('Prêt sans intérêt');

  fundingLineOptions = [
    'Prêt sans intérêt',
    'Subvention',
    'Financement hybride'
  ];

  // GOUVERNORATS
  selectedGovernorate = signal('Sfax');

  governorateOptions = [
    'Sfax',
    'Tunis',
    'Sousse',
    'Kairouan',
    'Bizerte',
    'Monastir',
    'Nabeul',
    'Gabès',
    'Médenine',
    'Gafsa'
  ];

  // MONTANT À AFFECTER
  allocatedAmount = signal('120000');

  // ENVELOPPES PAR CAMPAGNE ET LIGNE
  private readonly envelopes: Record<string, number> = {
    'Artisanat 2026|Prêt sans intérêt': 400000,
    'Artisanat 2026|Subvention': 150000,
    'Artisanat 2026|Financement hybride': 250000,
    'Artisanat 2027|Prêt sans intérêt': 500000,
    'Artisanat 2027|Subvention': 200000,
    'Artisanat 2027|Financement hybride': 300000,
    'Programme agricole 2026|Prêt sans intérêt': 350000,
    'Programme agricole 2026|Subvention': 180000,
    'Programme agricole 2026|Financement hybride': 220000,
    'Programme entrepreneuriat 2026|Prêt sans intérêt': 300000,
    'Programme entrepreneuriat 2026|Subvention': 120000,
    'Programme entrepreneuriat 2026|Financement hybride': 200000
  };

  // VENTILATIONS INITIALES
  allocations = signal<GovernorateAllocation[]>([
    {
      governorat: 'Sfax',
      montantAffecte: 120000,
      campagne: 'Artisanat 2026',
      ligneFinancement: 'Prêt sans intérêt'
    },
    {
      governorat: 'Tunis',
      montantAffecte: 100000,
      campagne: 'Artisanat 2026',
      ligneFinancement: 'Prêt sans intérêt'
    },
    {
      governorat: 'Sousse',
      montantAffecte: 80000,
      campagne: 'Artisanat 2026',
      ligneFinancement: 'Prêt sans intérêt'
    },
    {
      governorat: 'Kairouan',
      montantAffecte: 60000,
      campagne: 'Artisanat 2026',
      ligneFinancement: 'Prêt sans intérêt'
    },
    {
      governorat: 'Bizerte',
      montantAffecte: 40000,
      campagne: 'Artisanat 2026',
      ligneFinancement: 'Prêt sans intérêt'
    }
  ]);

  // ENVELOPPE DE LA LIGNE SÉLECTIONNÉE
  envelope = computed(() => {
    const key = `${this.selectedCampaign()}|${this.selectedFundingLine()}`;
    return this.envelopes[key] ?? 0;
  });

  // VENTILATIONS DE LA CAMPAGNE ET DE LA LIGNE
  campaignAllocations = computed(() =>
    this.allocations().filter(allocation =>
      allocation.campagne === this.selectedCampaign() &&
      allocation.ligneFinancement === this.selectedFundingLine()
    )
  );

  // TOTAL AFFECTÉ
  totalAllocated = computed(() =>
    this.campaignAllocations().reduce(
      (total, allocation) => total + allocation.montantAffecte,
      0
    )
  );

  distributionDescription = computed(() =>
    `Enveloppe : ${this.envelope().toLocaleString('fr-FR')} DT · affecté : ${this.totalAllocated().toLocaleString('fr-FR')} DT.`
  );

  // COLONNES DU TABLEAU
  distributionColumns = [
    { key: 'governorat', label: 'GOUVERNORAT' },
    { key: 'montantAffecte', label: 'MONTANT AFFECTÉ', type: 'amount' as const },
    { key: 'partEnveloppe', label: 'PART DE L’ENVELOPPE' }
  ];

  // LIGNES DU TABLEAU
  distributionRows = computed(() =>
    this.campaignAllocations()
      .sort((a, b) => b.montantAffecte - a.montantAffecte)
      .map(allocation => ({
        governorat: allocation.governorat,
        montantAffecte: allocation.montantAffecte,
        partEnveloppe: this.envelope() > 0
          ? `${((allocation.montantAffecte / this.envelope()) * 100).toFixed(0)} %`
          : '0 %'
      }))
  );

  // ÉVÉNEMENTS
  onCampaignChange(value: string): void {
    this.selectedCampaign.set(value);
    this.updateAmountFromSelection();
  }

  onFundingLineChange(value: string): void {
    this.selectedFundingLine.set(value);
    this.updateAmountFromSelection();
  }

  onGovernorateChange(value: string): void {
    this.selectedGovernorate.set(value);

    const existing = this.campaignAllocations().find(
      allocation => allocation.governorat === value
    );

    this.allocatedAmount.set(
      existing ? String(existing.montantAffecte) : ''
    );
  }

  onAmountChange(value: string): void {
    this.allocatedAmount.set(value);
  }

  // CONFIRMATION D'ENREGISTREMENT
showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSaveDistribution(): void {
  this.showSaveConfirmation.set(false);
  this.saveDistribution();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

// FORMATAGE DU MONTANT
get formattedAmount(): string {
  return Number(this.allocatedAmount()).toLocaleString('fr-FR');
}

  private updateAmountFromSelection(): void {
    const existing = this.campaignAllocations().find(
      allocation => allocation.governorat === this.selectedGovernorate()
    );

    this.allocatedAmount.set(
      existing ? String(existing.montantAffecte) : ''
    );
  }

  // ENREGISTRER LA VENTILATION
  saveDistribution(): void {
    const amount = Number(this.allocatedAmount());

    if (!this.selectedCampaign() || !this.selectedFundingLine() ||
        !this.selectedGovernorate() || !this.allocatedAmount().trim()) {
      alert('Veuillez remplir tous les champs.');
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      alert('Veuillez saisir un montant supérieur à zéro.');
      return;
    }

    const currentAllocation = this.campaignAllocations().find(
      allocation => allocation.governorat === this.selectedGovernorate()
    );

    const currentAmount = currentAllocation?.montantAffecte ?? 0;
    const newTotal = this.totalAllocated() - currentAmount + amount;

    if (newTotal > this.envelope()) {
      const remaining = this.envelope() - (this.totalAllocated() - currentAmount);

      alert(
        `Le montant dépasse l'enveloppe disponible. Montant maximum affectable : ${remaining.toLocaleString('fr-FR')} DT.`
      );
      return;
    }

    this.allocations.update(items => {
      const exists = items.some(allocation =>
        allocation.campagne === this.selectedCampaign() &&
        allocation.ligneFinancement === this.selectedFundingLine() &&
        allocation.governorat === this.selectedGovernorate()
      );

      if (exists) {
        return items.map(allocation =>
          allocation.campagne === this.selectedCampaign() &&
          allocation.ligneFinancement === this.selectedFundingLine() &&
          allocation.governorat === this.selectedGovernorate()
            ? { ...allocation, montantAffecte: amount }
            : allocation
        );
      }

      return [
        ...items,
        {
          governorat: this.selectedGovernorate(),
          montantAffecte: amount,
          campagne: this.selectedCampaign(),
          ligneFinancement: this.selectedFundingLine()
        }
      ];
    });

    alert('Ventilation enregistrée avec succès.');
  }

  // ANNULER
  cancel(): void {
    this.selectedCampaign.set('Artisanat 2026');
    this.selectedFundingLine.set('Prêt sans intérêt');
    this.selectedGovernorate.set('Sfax');
    this.allocatedAmount.set('120000');
  }
}
