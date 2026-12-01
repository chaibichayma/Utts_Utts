
import { Component, computed, signal } from '@angular/core';

import { TableColumn } from '../../../../core/models/financing.model';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface FundingLineRecord {
  id: number;
  code: string;
  labelFr: string;
  labelAr: string;
  type: string;
}

@Component({
  selector: 'app-funding-lines',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    AppButton,
    DataTable,
    SelectField,
    FormField,
    SummaryHeader,
    ConfirmationDialog
  ],
  templateUrl: './funding-lines.html',
  styleUrl: './funding-lines.css'
})
export class FundingLines {

  // =====================================
  // FORMULAIRE
  // =====================================

  readonly code = signal('LIG-PSI');
  readonly selectedType = signal('Remboursable');
  readonly labelFr = signal('Prêt sans intérêt');
  readonly labelAr = signal('قرض بدون فائدة');

  readonly typeOptions = [
    'Remboursable',
    'Non remboursable',
    'Hybride'
  ];

  // =====================================
  // LIGNES EXISTANTES
  // =====================================

  readonly fundingLines = signal<FundingLineRecord[]>([
    {
      id: 1,
      code: 'LIG-PSI',
      labelFr: 'Prêt sans intérêt',
      labelAr: 'قرض بدون فائدة',
      type: 'Remboursable'
    },
    {
      id: 2,
      code: 'LIG-SUB',
      labelFr: 'Subvention',
      labelAr: 'منحة',
      type: 'Non remboursable'
    },
    {
      id: 3,
      code: 'LIG-HYB',
      labelFr: 'Financement hybride',
      labelAr: 'تمويل هجين',
      type: 'Hybride'
    }
  ]);

  // =====================================
  // TABLEAU
  // =====================================

  readonly lineCount = computed(() => this.fundingLines().length);

  readonly linesDescription = computed(() =>
    `${this.lineCount()} lignes.`
  );

  readonly columns: TableColumn[] = [
    { key: 'code', label: 'CODE', width: '20%' },
    { key: 'labelFr', label: 'LIBELLÉ - FR', width: '25%' },
    { key: 'labelAr', label: 'LIBELLÉ - AR', width: '25%' },
    { key: 'type', label: 'TYPE', width: '30%' }
  ];

  // =====================================
  // MISE À JOUR DES CHAMPS
  // =====================================

  updateCode(value: string): void {
    this.code.set(value);
  }

  updateType(value: string): void {
    this.selectedType.set(value);
  }

  updateLabelFr(value: string): void {
    this.labelFr.set(value);
  }

  updateLabelAr(value: string): void {
    this.labelAr.set(value);
  }

  // =====================================
  // ENREGISTRER UNE LIGNE
  // =====================================

  saveFundingLine(): void {
    const codeValue = this.code().trim().toUpperCase();
    const labelFrValue = this.labelFr().trim();
    const labelArValue = this.labelAr().trim();

    if (!codeValue || !labelFrValue || !labelArValue || !this.selectedType()) {
      alert('Veuillez remplir tous les champs.');
      return;
    }

    const exists = this.fundingLines().some(
      line => line.code.toLowerCase() === codeValue.toLowerCase()
    );

    if (exists) {
      alert('Ce code de ligne de financement existe déjà.');
      return;
    }

    const newLine: FundingLineRecord = {
      id: Math.max(0, ...this.fundingLines().map(line => line.id)) + 1,
      code: codeValue,
      labelFr: labelFrValue,
      labelAr: labelArValue,
      type: this.selectedType()
    };

    this.fundingLines.update(lines => [...lines, newLine]);

    alert('Ligne de financement enregistrée avec succès.');

    this.resetForm();
  }

  // =====================================
  // RÉINITIALISER LE FORMULAIRE
  // =====================================

  resetForm(): void {
    this.code.set('');
    this.selectedType.set('Remboursable');
    this.labelFr.set('');
    this.labelAr.set('');
  }

  // CONFIRMATION D'ENREGISTREMENT
readonly showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSaveFundingLine(): void {
  this.showSaveConfirmation.set(false);
  this.saveFundingLine();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

  // =====================================
  // ANNULER
  // =====================================

  cancel(): void {
    this.resetForm();
  }
}
