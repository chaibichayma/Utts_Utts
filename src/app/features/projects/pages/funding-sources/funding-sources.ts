
import { Component, computed, signal } from '@angular/core';

import { TableColumn } from '../../../../core/models/financing.model';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { ToggleField } from '../../../../shared/components/toggle-field/toggle-field';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface FundingSource {
  id: number;
  code: string;
  labelFr: string;
  labelAr: string;
  type: string;
  procedure: string;
  funder: string;
  funderRule: string;
  origin: string;
  conventionDate: string;
  status: string;
}

@Component({
  selector: 'app-funding-sources',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    AppButton,
    DataTable,
    SelectField,
    ReadonlyField,
    FormField,
    ToggleField,
    ConfirmationDialog,
  ],
  templateUrl: './funding-sources.html',
  styleUrl: './funding-sources.css',
})
export class FundingSources {

  // =====================================
  // FORMULAIRE
  // =====================================

  readonly code = signal('SRC-FDS');
  readonly type = signal('Fonds');
  readonly labelFr = signal('Fonds de soutien');
  readonly labelAr = signal('صندوق الدعم');

  readonly procedure = signal(
    "3 - Étude par l'administrateur central"
  );

  readonly funder = signal('Banque Tunisienne de Solidarité');

  readonly funderRule = signal(
    'Remboursement sans intérêts'
  );

  readonly origin = signal('Bailleur de fonds');

  readonly originOptions = [
    'Bailleur de fonds',
    'Conseil régional',
    'État',
    'Organisation internationale',
    'Autre'
  ];

  readonly conventionDate = signal('2026-03-12');

  readonly isActive = signal(true);

  // =====================================
  // SOURCES EXISTANTES
  // =====================================

  readonly sources = signal<FundingSource[]>([
    {
      id: 1,
      code: 'SRC-COOP',
      labelFr: 'Projet de coopération',
      labelAr: 'مشروع تعاون',
      type: 'Coopération',
      procedure: '1',
      funder: 'Banque Tunisienne de Solidarité',
      funderRule: 'Remboursement sans intérêts',
      origin: 'Bailleur de fonds',
      conventionDate: '2026-03-12',
      status: 'Active',
    },
    {
      id: 2,
      code: 'SRC-REG',
      labelFr: 'Financement régional',
      labelAr: 'تمويل جهوي',
      type: 'Régional',
      procedure: '2',
      funder: 'Banque Tunisienne de Solidarité',
      funderRule: 'Remboursement avec intérêts',
      origin: 'Conseil régional',
      conventionDate: '2026-03-12',
      status: 'Active',
    },
    {
      id: 3,
      code: 'SRC-FDS',
      labelFr: 'Fonds de soutien',
      labelAr: 'صندوق الدعم',
      type: 'Fonds',
      procedure: '3',
      funder: 'Banque Tunisienne de Solidarité',
      funderRule: 'Remboursement sans intérêts',
      origin: 'Bailleur de fonds',
      conventionDate: '2026-03-12',
      status: 'Active',
    },
    {
      id: 4,
      code: 'SRC-SUB',
      labelFr: 'Subvention du programme',
      labelAr: 'منحة البرنامج',
      type: 'Subvention',
      procedure: '4',
      funder: 'Banque Tunisienne de Solidarité',
      funderRule: 'Sans remboursement',
      origin: 'État',
      conventionDate: '2026-03-12',
      status: 'Active',
    },
  ]);

  // =====================================
  // COLONNES DU TABLEAU
  // =====================================

  readonly columns: TableColumn[] = [
    { key: 'code', label: 'Code', width: '17%' },
    { key: 'labelFr', label: 'Libellé · FR', width: '17%' },
    { key: 'labelAr', label: 'Libellé · AR', width: '17%' },
    { key: 'type', label: 'Type', width: '17%' },
    { key: 'procedure', label: 'Procédure', width: '17%' },
    { key: 'status', label: 'Statut', type: 'status', width: '15%' },
  ];

  readonly sourceCount = computed(() => this.sources().length);

  // =====================================
  // MISE À JOUR DES CHAMPS
  // =====================================

  updateCodeValue(value: string): void {
    this.code.set(value);
  }

  updateTypeValue(value: string): void {
    this.type.set(value);
  }

  updateLabelFrValue(value: string): void {
    this.labelFr.set(value);
  }

  updateLabelArValue(value: string): void {
    this.labelAr.set(value);
  }

  updateProcedureValue(value: string): void {
    this.procedure.set(value);
  }

  updateFunderValue(value: string): void {
    this.funder.set(value);
  }

  updateFunderRuleValue(value: string): void {
    this.funderRule.set(value);
  }

  updateOriginValue(value: string): void {
    this.origin.set(value);
  }

  // CONFIRMATION D'ENREGISTREMENT
readonly showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSaveSource(): void {
  this.showSaveConfirmation.set(false);
  this.saveSource();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

  updateConventionDateValue(value: string): void {
    this.conventionDate.set(value);
  }

  updateActiveValue(value: boolean): void {
    this.isActive.set(value);
  }

  // =====================================
  // ENREGISTRER UNE SOURCE
  // =====================================

  saveSource(): void {

    const code = this.code().trim();
    const labelFr = this.labelFr().trim();
    const labelAr = this.labelAr().trim();

    if (
      !code ||
      !labelFr ||
      !labelAr ||
      !this.origin() ||
      !this.conventionDate()
    ) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    const exists = this.sources().some(
      source => source.code.toLowerCase() === code.toLowerCase()
    );

    if (exists) {
      alert('Ce code source existe déjà.');
      return;
    }

    const newSource: FundingSource = {
      id: Math.max(
        0,
        ...this.sources().map(source => source.id)
      ) + 1,

      code,
      labelFr,
      labelAr,
      type: this.type(),
      procedure: this.procedure().split(' - ')[0],
      funder: this.funder(),
      funderRule: this.funderRule(),
      origin: this.origin(),
      conventionDate: this.conventionDate(),
      status: this.isActive() ? 'Active' : 'Inactive',
    };

    this.sources.update(items => [...items, newSource]);

    alert('Source de financement enregistrée avec succès.');

    this.resetForm();
  }

  // =====================================
  // RÉINITIALISER LE FORMULAIRE
  // =====================================

  resetForm(): void {
    this.code.set('');
    this.type.set('Fonds');
    this.labelFr.set('');
    this.labelAr.set('');

    this.procedure.set(
      "3 - Étude par l'administrateur central"
    );

    this.funder.set('Banque Tunisienne de Solidarité');

    this.funderRule.set(
      'Remboursement sans intérêts'
    );

    this.origin.set('Bailleur de fonds');
    this.conventionDate.set('2026-03-12');

    this.isActive.set(true);
  }

  // =====================================
  // ANNULER
  // =====================================

  cancel(): void {
    this.resetForm();
  }
}
