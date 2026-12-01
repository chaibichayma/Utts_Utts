
import { Component, computed, signal } from '@angular/core';

import { TableColumn } from '../../../../core/models/financing.model';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface FunderRecord {
  id: number;
  code: string;
  labelFr: string;
  labelAr: string;
}

@Component({
  selector: 'app-funders',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    AppButton,
    DataTable,
    FormField,
    SummaryHeader,
    ConfirmationDialog
  ],
  templateUrl: './funders.html',
  styleUrl: './funders.css'
})
export class Funders {

  // =====================================
  // FORMULAIRE
  // =====================================

  readonly code = signal('BLR-BTS');
  readonly labelFr = signal('Banque Tunisienne de Solidarité');
  readonly labelAr = signal('البنك التونسي للتضامن');

  // =====================================
  // BAILLEURS EXISTANTS
  // =====================================

  readonly funders = signal<FunderRecord[]>([
    {
      id: 1,
      code: 'BLR-BTS',
      labelFr: 'Banque Tunisienne de Solidarité',
      labelAr: 'البنك التونسي للتضامن'
    },
    {
      id: 2,
      code: 'BLR-UE',
      labelFr: 'Union européenne',
      labelAr: 'الاتحاد الأوروبي'
    },
    {
      id: 3,
      code: 'BLR-REG',
      labelFr: 'Région de Sfax',
      labelAr: 'ولاية صفاقس'
    }
  ]);

  // =====================================
  // TABLEAU
  // =====================================

  readonly funderCount = computed(() => this.funders().length);

  readonly fundersDescription = computed(() =>
    `${this.funderCount()} bailleurs.`
  );

  readonly columns: TableColumn[] = [
    { key: 'code', label: 'CODE', width: '25%' },
    { key: 'labelFr', label: 'LIBELLÉ - FR', width: '35%' },
    { key: 'labelAr', label: 'LIBELLÉ - AR', width: '40%' }
  ];

  // =====================================
  // MISE À JOUR DES CHAMPS
  // =====================================

  updateCode(value: string): void {
    this.code.set(value);
  }

  updateLabelFr(value: string): void {
    this.labelFr.set(value);
  }

  updateLabelAr(value: string): void {
    this.labelAr.set(value);
  }

  // =====================================
  // ENREGISTRER UN BAILLEUR
  // =====================================

  saveFunder(): void {
    const codeValue = this.code().trim().toUpperCase();
    const labelFrValue = this.labelFr().trim();
    const labelArValue = this.labelAr().trim();

    // Le libellé arabe est facultatif
    if (!codeValue || !labelFrValue) {
      alert('Veuillez saisir le code et le libellé français.');
      return;
    }

    const exists = this.funders().some(
      funder => funder.code.toLowerCase() === codeValue.toLowerCase()
    );

    if (exists) {
      alert('Ce code de bailleur existe déjà.');
      return;
    }

    const newFunder: FunderRecord = {
      id: Math.max(0, ...this.funders().map(funder => funder.id)) + 1,
      code: codeValue,
      labelFr: labelFrValue,
      labelAr: labelArValue
    };

    this.funders.update(items => [...items, newFunder]);

    alert('Bailleur de fonds enregistré avec succès.');

    this.resetForm();
  }

  // =====================================
  // RÉINITIALISER LE FORMULAIRE
  // =====================================

  resetForm(): void {
    this.code.set('');
    this.labelFr.set('');
    this.labelAr.set('');
  }

  // CONFIRMATION D'ENREGISTREMENT
readonly showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSaveFunder(): void {
  this.showSaveConfirmation.set(false);
  this.saveFunder();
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
