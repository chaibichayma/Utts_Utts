
import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

import { TableColumn } from '../../../../core/models/financing.model';

import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppFooter } from '../../../../shared/components/app-footer/app-footer';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { FormSection } from '../../../../shared/components/form-section/form-section';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface FinancingDossier {
  reference: string;
  applicant: string;
  amount: number;
  label: string;
}

interface FinancingLine {
  id: number;
  label: string;
  type: string;
  percentage: number;
  amount: number;
}

@Component({
  selector: 'app-financing-distribution',
  standalone: true,
  imports: [
    AppButton,
    DataTable,
    AppFooter,
    PageHeader,
    FormSection,
    SelectField,
    ReadonlyField,
    FormField,
    AppCard,
    SummaryHeader,
    ConfirmationDialog,
  ],
  templateUrl: './financing-distribution.html',
  styleUrl: './financing-distribution.css',
})
export class FinancingDistribution {
  constructor(private router: Router) {}

  // Dossiers disponibles
  readonly dossiers = signal<FinancingDossier[]>([
    {
      reference: 'DOS-2026-0148',
      applicant: 'Salma Gharbi',
      amount: 12000,
      label: 'DOS-2026-0148 - Salma Gharbi',
    },
    {
      reference: 'DOS-2024-0091',
      applicant: 'Ahmed Ben Ali',
      amount: 8000,
      label: 'DOS-2024-0091 - Ahmed Ben Ali',
    },
  ]);

  // Dossier sélectionné
  readonly selectedDossier = signal('DOS-2026-0148');

  readonly currentDossier = computed(() =>
    this.dossiers().find(
      dossier => dossier.reference === this.selectedDossier()
    ) ?? this.dossiers()[0]
  );

  // Formulaire d'ajout
  readonly selectedLine = signal('Subvention');
  readonly percentage = signal(30);

  // Lignes de financement initiales
  readonly financingLines = signal<FinancingLine[]>([
    {
      id: 1,
      label: 'Prêt sans intérêt',
      type: 'Remboursable',
      percentage: 70,
      amount: 8400,
    },
    {
      id: 2,
      label: 'Subvention',
      type: 'Non remboursable',
      percentage: 30,
      amount: 3600,
    },
  ]);

  // Colonnes du tableau
  readonly columns: TableColumn[] = [
    {
      key: 'label',
      label: 'LIGNE DE FINANCEMENT',
      width: '25%',
    },
    {
      key: 'type',
      label: 'TYPE',
      width: '25%',
    },
    {
      key: 'percentageText',
      label: 'POURCENTAGE',
      width: '25%',
    },
    {
      key: 'amount',
      label: 'MONTANT',
      type: 'amount',
      width: '25%',
    },
  ];

  // Calculs
  readonly totalPercentage = computed(() =>
    this.financingLines().reduce(
      (total, line) => total + line.percentage,
      0
    )
  );

  readonly totalAmount = computed(() =>
    this.financingLines().reduce(
      (total, line) => total + line.amount,
      0
    )
  );

  readonly calculatedAmount = computed(() =>
    Math.round(
      this.currentDossier().amount * this.percentage() / 100
    )
  );

  readonly remainingPercentage = computed(() =>
    Math.max(0, 100 - this.totalPercentage())
  );

  readonly tableRows = computed(() =>
    this.financingLines().map(line => ({
      ...line,
      percentageText: `${line.percentage} %`,
    }))
  );

  onLineChange(value: string): void {
  this.selectedLine.set(value);
}

// CONFIRMATION D'AJOUT
readonly showAddConfirmation = signal(false);

openAddConfirmation(): void {
  this.showAddConfirmation.set(true);
}

confirmAddLine(): void {
  this.showAddConfirmation.set(false);
  this.addLine();
}

cancelAddConfirmation(): void {
  this.showAddConfirmation.set(false);
}



onPercentageChange(value: string): void {
  const numericValue = Number(value);

  if (!Number.isFinite(numericValue)) {
    this.percentage.set(0);
    return;
  }

  this.percentage.set(
    Math.min(100, Math.max(0, numericValue))
  );
}

onDossierChange(value: string): void {
  this.selectedDossier.set(value);
}

 

  // Ajouter une ligne
  addLine(): void {
    const value = this.percentage();

    if (value <= 0) {
      alert('Veuillez saisir un pourcentage supérieur à zéro.');
      return;
    }

    if (value > this.remainingPercentage()) {
      alert(
        `Le pourcentage restant est de ${this.remainingPercentage()} %.`
      );
      return;
    }

    const isGrant = this.selectedLine() === 'Subvention';

    const line: FinancingLine = {
      id: Date.now(),
      label: this.selectedLine(),
      type: isGrant ? 'Non remboursable' : 'Remboursable',
      percentage: value,
      amount: this.calculatedAmount(),
    };

    this.financingLines.update(lines => [
      ...lines,
      line,
    ]);

    this.percentage.set(this.remainingPercentageAfterAdd(value));
  }

  private remainingPercentageAfterAdd(value: number): number {
    return Math.max(0, 100 - this.totalPercentage() - value);
  }

  cancel(): void {
    this.router.navigate(['/financing/applicants']);
  }

  save(): void {
    if (this.totalPercentage() !== 100) {
      alert('La répartition doit totaliser exactement 100 %.');
      return;
    }

    console.log('Répartition à enregistrer :', {
      dossier: this.currentDossier(),
      lines: this.financingLines(),
      total: this.totalAmount(),
    });

    alert('Répartition validée (démonstration).');
  }
}
