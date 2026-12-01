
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

interface Delegation {
  governorate: string;
  labelFr: string;
  labelAr: string;
}

@Component({
  selector: 'app-delegations',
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
  templateUrl: './delegations.html',
  styleUrl: './delegations.css'
})
export class Delegations {

  // Liste des gouvernorats
  readonly governorateOptions = [
    'Sfax',
    'Tunis',
    'Sousse',
    'Monastir'
  ];

  // Formulaire
  readonly form = signal<Delegation>({
    governorate: '',
    labelFr: '',
    labelAr: ''
  });

  // Liste des délégations
  readonly delegations = signal<Delegation[]>([
    {
      governorate: 'Sfax',
      labelFr: 'Sfax Ville',
      labelAr: 'صفاقس المدينة'
    },
    {
      governorate: 'Sfax',
      labelFr: 'Sfax Sud',
      labelAr: 'صفاقس الجنوبية'
    },
    {
      governorate: 'Sfax',
      labelFr: 'Agareb',
      labelAr: 'عقارب'
    },
    {
      governorate: 'Sousse',
      labelFr: 'Sousse Ville',
      labelAr: 'سوسة المدينة'
    }
  ]);

  // Colonnes du tableau
  readonly columns: TableColumn[] = [
    { key: 'governorate', label: 'Gouvernorat' },
    { key: 'labelFr', label: 'Libellé - FR' },
    { key: 'labelAr', label: 'Libellé - AR' }
  ];

  // Modifier le gouvernorat
  updateGovernorate(value: string): void {
    this.form.update(current => ({
      ...current,
      governorate: value
    }));
  }

  // Modifier les libellés
  updateField(field: 'labelFr' | 'labelAr', value: string): void {
    this.form.update(current => ({
      ...current,
      [field]: value
    }));
  }

  // Enregistrer une délégation
  save(): void {
    const value = this.form();

    if (
      !value.governorate ||
      !value.labelFr.trim() ||
      !value.labelAr.trim()
    ) {
      return;
    }

    // Vérifier si la délégation existe déjà
    const exists = this.delegations().some(
      item =>
        item.governorate === value.governorate &&
        item.labelFr.toLowerCase() === value.labelFr.trim().toLowerCase()
    );

    if (exists) {
      return;
    }

    this.delegations.update(items => [
      ...items,
      {
        governorate: value.governorate,
        labelFr: value.labelFr.trim(),
        labelAr: value.labelAr.trim()
      }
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
      governorate: '',
      labelFr: '',
      labelAr: ''
    });
  }
}
