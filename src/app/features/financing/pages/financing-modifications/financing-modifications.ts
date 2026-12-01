
import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

import { TableColumn } from '../../../../core/models/financing.model';

import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppFooter } from '../../../../shared/components/app-footer/app-footer';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { FormSection } from '../../../../shared/components/form-section/form-section';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { InfoAlert } from '../../../../shared/components/info-alert/info-alert';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface ModificationDossier {
  reference: string;
  applicant: string;
  label: string;
}

interface ModificationRequest {
  id: number;
  dossierReference: string;
  requestDate: string;
  applicant: string;
  field: string;
  oldValue: string;
  newValue: string;
  status: 'En attente' | 'Validée' | 'Rejetée';
  treatmentDate: string;
}

@Component({
  selector: 'app-financing-modifications',
  standalone: true,
  imports: [
    AppButton,
    DataTable,
    AppCard,
    SelectField,
    ReadonlyField,
    FormField,
    FormSection,
    SummaryHeader,
    PageHeader,
    InfoAlert,
    ConfirmationDialog,
  ],
  templateUrl: './financing-modifications.html',
  styleUrl: './financing-modifications.css',
})
export class FinancingModifications {
  constructor(private router: Router) {}

  // Dossiers disponibles
  readonly dossiers = signal<ModificationDossier[]>([
    {
      reference: 'DOS-2026-0148',
      applicant: 'Salma Gharbi',
      label: 'DOS-2026-0148 - Salma Gharbi',
    },
    {
      reference: 'DOS-2024-0091',
      applicant: 'Ahmed Ben Ali',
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

  // Champs modifiables
  readonly availableFields = [
    'Téléphone du bénéficiaire',
    'Adresse',
    'Spécialité',
    'Nom du bénéficiaire',
    'Prénom du bénéficiaire',
    'Email',
  ];

  readonly selectedField = signal('Téléphone du bénéficiaire');

  // Anciennes valeurs fictives
  readonly oldValues: Record<string, string> = {
    'Téléphone du bénéficiaire': '+216 98 123 456',
    'Adresse': '12 rue Ibn Khaldoun',
    'Spécialité': 'Menuiserie',
    'Nom du bénéficiaire': 'Ben Amor',
    'Prénom du bénéficiaire': 'Meriem',
    'Email': 'meriem.benamor@example.tn',
  };

  readonly newValue = signal('+216 98 777 123');

  readonly currentOldValue = computed(
    () => this.oldValues[this.selectedField()] ?? ''
  );

  // Historique des demandes
  readonly requests = signal<ModificationRequest[]>([
  {
    id: 1,
    dossierReference: 'DEM-2026-342',
    requestDate: '02/06/2026',
    applicant: 'Salma Gharbi',
    field: 'Téléphone',
    oldValue: '+216 98 123 456',
    newValue: '+216 98 777 123',
    status: 'En attente',
    treatmentDate: '',
  },
  {
    id: 2,
    dossierReference: 'DEM-2026-342',
    requestDate: '18/05/2026',
    applicant: 'Salma Gharbi',
    field: 'Adresse',
    oldValue: '12 rue Ibn Khaldoun',
    newValue: '14 rue Ibn Khaldoun',
    status: 'Validée',
    treatmentDate: 'Non renseignée',
  },
  {
    id: 3,
    dossierReference: 'DEM-2026-342',
    requestDate: '10/05/2026',
    applicant: 'Salma Gharbi',
    field: 'Spécialité',
    oldValue: 'Menuiserie',
    newValue: 'Ébénisterie',
    status: 'Rejetée',
    treatmentDate: 'Non renseignée',
  },
]);

  readonly columns: TableColumn[] = [
    {
      key: 'requestDate',
      label: 'DATE DE LA DEMANDE',
      width: '13%',
    },
    {
      key: 'applicant',
      label: 'DEMANDEUR',
      width: '15%',
    },
    {
      key: 'field',
      label: 'CHAMP',
      width: '14%',
    },
    {
      key: 'oldValue',
      label: 'AVANT',
      width: '15%',
    },
    {
      key: 'newValue',
      label: 'APRÈS',
      width: '15%',
    },
    {
      key: 'status',
      label: 'STATUT',
      type: 'status',
      width: '12%',
    },
    {
      key: 'treatmentDate',
      label: 'Date de traitement',
      width: '16%',
    },
  ];

  openModificationDetail(row: object): void {
  const request = row as ModificationRequest;

  this.router.navigate([
    '/financing/modifications',
    request.dossierReference
  ]);
}

readonly showSubmitConfirmation = signal(false);

openSubmitConfirmation(): void {
  this.showSubmitConfirmation.set(true);
}

confirmSubmitRequest(): void {
  this.showSubmitConfirmation.set(false);
  this.submitRequest();
}

cancelSubmitConfirmation(): void {
  this.showSubmitConfirmation.set(false);
}


  // Soumettre une demande
  submitRequest(): void {
    const value = this.newValue().trim();

    if (!value) {
      alert('Veuillez saisir la nouvelle valeur.');
      return;
    }

    const dossier = this.currentDossier();

    if (!dossier) {
      alert('Veuillez sélectionner un dossier.');
      return;
    }

    const newRequest: ModificationRequest = {
      id: Date.now(),
      requestDate: new Date().toLocaleDateString('fr-FR'),
      applicant: dossier.applicant,
      field: this.selectedField(),
      oldValue: this.currentOldValue(),
      newValue: value,
      status: 'En attente',
      treatmentDate: 'Non renseignée',
      dossierReference: dossier.reference,
    };

    this.requests.update(items => [
      newRequest,
      ...items,
    ]);

    alert('La demande de modification a été soumise pour validation.');

    this.newValue.set('');
  }

  cancel(): void {
    this.router.navigate(['/financing/applicants']);
  }

  onDossierChange(value: string): void {
  this.selectedDossier.set(value);
}

onFieldChange(value: string): void {
  this.selectedField.set(value);
}

onNewValueChange(value: string): void {
  this.newValue.set(value);
}
}
