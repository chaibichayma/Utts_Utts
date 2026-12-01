
import { Component, signal } from '@angular/core';

import { PageHeader } from '../../../../../shared/components/page-header/page-header';
import { SummaryHeader } from '../../../../../shared/components/summary-header/summary-header';
import { AppCard } from '../../../../../shared/components/app-card/app-card';
import { SelectField } from '../../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../../shared/components/form-field/form-field';
import { DataTable } from '../../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../../shared/components/app-button/app-button';

import { TableColumn } from '../../../../../core/models/financing.model';
import { ConfirmationDialog } from '../../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface Locality {
  delegation: string;
  labelFr: string;
  labelAr: string;
}

@Component({
  selector: 'app-localities',
  standalone: true,
  imports: [
    PageHeader,
    SummaryHeader,
    AppCard,
    SelectField,
    FormField,
    DataTable,
    AppButton,
    ConfirmationDialog,
  ],
  templateUrl: './localities.html',
  styleUrl: './localities.css'
})
export class Localities {

  // Liste des délégations
  readonly delegationOptions = [
    'Sfax Ville',
    'Sfax Sud',
    'Tinja',
    'Agareb'
  ];

  // Formulaire
  readonly form = signal<Locality>({
    delegation: '',
    labelFr: '',
    labelAr: ''
  });

  // Données des localités
  readonly localities = signal<Locality[]>([
    {
      delegation: 'Sfax Sud',
      labelFr: 'El Ain',
      labelAr: 'العين'
    },
    {
      delegation: 'Sfax Ville',
      labelFr: 'Sfax Centre',
      labelAr: 'صفاقس المركز'
    },
    {
      delegation: 'Agareb',
      labelFr: 'Agareb Centre',
      labelAr: 'عقارب المركز'
    }
  ]);

  // Colonnes du tableau
  readonly columns: TableColumn[] = [
    { key: 'delegation', label: 'Délégation' },
    { key: 'labelFr', label: 'Libellé - FR' },
    { key: 'labelAr', label: 'Libellé - AR' }
  ];

  // Modifier la délégation
  updateDelegation(value: string): void {
    this.form.update(current => ({
      ...current,
      delegation: value
    }));
  }

  // Modifier les libellés
  updateField(field: 'labelFr' | 'labelAr', value: string): void {
    this.form.update(current => ({
      ...current,
      [field]: value
    }));
  }

  // Enregistrer une localité
  save(): void {
    const value = this.form();

    if (
      !value.delegation ||
      !value.labelFr.trim() ||
      !value.labelAr.trim()
    ) {
      return;
    }

    this.localities.update(items => [
      ...items,
      { ...value }
    ]);

    this.cancel();
  }

  // =====================================
// CONFIRMATION ENREGISTREMENT
// =====================================

readonly showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSave(): void {
  this.showSaveConfirmation.set(false);
  this.save();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

  // Réinitialiser le formulaire
  cancel(): void {
    this.form.set({
      delegation: '',
      labelFr: '',
      labelAr: ''
    });
  }
}
