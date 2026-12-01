
import { Component, signal } from '@angular/core';

import { PageHeader } from '../../../../../shared/components/page-header/page-header';
import { SummaryHeader } from '../../../../../shared/components/summary-header/summary-header';
import { AppCard } from '../../../../../shared/components/app-card/app-card';
import { FormField } from '../../../../../shared/components/form-field/form-field';
import { DataTable } from '../../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../../shared/components/app-button/app-button';

import { TableColumn } from '../../../../../core/models/financing.model';
import { ConfirmationDialog } from '../../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface Governorate {
  code: string;
  labelFr: string;
  labelAr: string;
}

@Component({
  selector: 'app-governorates',
  standalone: true,
  imports: [
    PageHeader,
    SummaryHeader,
    AppCard,
    FormField,
    DataTable,
    AppButton,
    ConfirmationDialog,
  ],
  templateUrl: './governorates.html',
  styleUrl: './governorates.css'
})
export class Governorates {

  // Formulaire
  readonly form = signal<Governorate>({
    code: '',
    labelFr: '',
    labelAr: ''
  });

  // Liste des gouvernorats
  readonly governorates = signal<Governorate[]>([
    { code: 'SFx', labelFr: 'Sfax', labelAr: 'صفاقس' },
    { code: 'TUN', labelFr: 'Tunis', labelAr: 'تونس' },
    { code: 'SUS', labelFr: 'Sousse', labelAr: 'سوسة' },
    { code: 'MON', labelFr: 'Monastir', labelAr: 'المنستير' }
  ]);

  // Colonnes du tableau
  readonly columns: TableColumn[] = [
    { key: 'code', label: 'Code' },
    { key: 'labelFr', label: 'Libellé - FR' },
    { key: 'labelAr', label: 'Libellé - AR' }
  ];

  // Modifier un champ
  updateField(field: keyof Governorate, value: string): void {
    this.form.update(current => ({
      ...current,
      [field]: value
    }));
  }

  // Enregistrer un gouvernorat
  save(): void {
    const value = this.form();

    if (
      !value.code.trim() ||
      !value.labelFr.trim() ||
      !value.labelAr.trim()
    ) {
      return;
    }

    // Vérifier si le code existe déjà
    const exists = this.governorates().some(
      item => item.code.toLowerCase() === value.code.trim().toLowerCase()
    );

    if (exists) {
      return;
    }

    this.governorates.update(items => [
      ...items,
      {
        code: value.code.trim(),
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
      code: '',
      labelFr: '',
      labelAr: ''
    });
  }
}
