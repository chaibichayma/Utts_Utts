
import { Component, computed, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { FormsModule } from '@angular/forms';


import { TableColumn } from '../../core/models/financing.model';
import { AppButton } from '../../shared/components/app-button/app-button';
import { BeneficiaryDetailsData, BeneficiaryDossier } from '../../core/models/beneficiary-details.model';
import { DataTable } from '../../shared/components/data-table/data-table';
import { PageHeader } from '../../shared/components/page-header/page-header';
import { SummaryHeader } from '../../shared/components/summary-header/summary-header';
import { FormSection } from '../../shared/components/form-section/form-section';
import { SelectField } from '../../shared/components/select-field/select-field';
import { FormField } from '../../shared/components/form-field/form-field';
import { TextareaField } from '../../shared/components/textarea-field/textarea-field';
import { InfoAlert } from '../../shared/components/info-alert/info-alert';
import { AppCard } from '../../shared/components/app-card/app-card';
import { ConfirmationDialog } from '../../shared/components/confirmation-dialog/confirmation-dialog';

@Component({
  selector: 'app-beneficiary-details',
  standalone: true,
  imports: [
    FormsModule,
    AppButton,
    DataTable,
    PageHeader,
    SummaryHeader,
    TextareaField,
    FormField,
    FormSection,
    SelectField,
    InfoAlert,
    AppCard,
    ConfirmationDialog,
  ],
  templateUrl: './beneficiary-details.html',
  styleUrl: './beneficiary-details.css',
})
export class BeneficiaryDetails {

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {
    const cin = this.route.snapshot.paramMap.get('cin');

    if (cin) {
      this.form.update(current => ({
        ...current,
        cin,
      }));
    }
  }

  readonly saving = signal(false);
  readonly selectedFile = signal<File | null>(null);

  readonly form = signal<BeneficiaryDetailsData>({
    cin: '07421863',
    cinDeliveryDate: '2015-06-02',
    cinDeliveryPlace: 'Sfax',

    lastNameFr: 'Gharbi',
    lastNameAr: 'الغربي',
    firstNameFr: 'Salma',
    firstNameAr: 'سلمى',

    sex: 'Féminin',
    birthDate: '1988-03-14',
    phone: '+216 98 123 456',
    email: 'salma.gharbi@exemple.tn',

    addressFr: '12 rue Ibn Khaldoun, Sfax',
    addressAr: '12 نهج ابن خلدون، صفاقس',
    governorate: 'Sfax',
    delegation: 'Sfax Sud',
    locality: 'El Ain',

    handicap: 'Non renseigné',
    educationLevel: 'Non renseigné',
    socialCoverage: 'Non renseigné',

    spouseLastNameFr: '',
    spouseLastNameAr: '',
    spouseFirstNameFr: '',
    spouseFirstNameAr: '',
    spouseCin: '',
    spouseBirthDate: '',
    spousePhone: '',
    spouseProfessionFr: '',
    spouseProfessionAr: '',

    observationFr: '',
    observationAr: '',
    riskConsultationDate: '',
    riskResult: 'Non consultée',
  });

  readonly beneficiaryName = computed(
    () => `${this.form().firstNameFr} ${this.form().lastNameFr}`.trim()
  );

  readonly dossierColumns: TableColumn[] = [
    {
      key: 'reference',
      label: 'N° DE DOSSIER',
      width: '21%',
    },
    {
      key: 'project',
      label: 'PROJET',
      width: '22%',
    },
    {
      key: 'campaign',
      label: 'CAMPAGNE',
      width: '19%',
    },
    {
      key: 'amount',
      label: 'MONTANT',
      type: 'amount',
      width: '19%',
    },
    {
      key: 'status',
      label: 'STATUT',
      type: 'status',
      width: '19%',
    },
  ];

  readonly dossiers = signal<BeneficiaryDossier[]>([
    {
      id: 1,
      reference: 'DOS-2026-0148',
      project: 'Atelier de menuiserie artisanale',
      campaign: 'Artisanat 2026',
      amount: 12000,
      status: 'En étude',
    },
    {
      id: 2,
      reference: 'DOS-2024-0091',
      project: 'Élevage ovin',
      campaign: 'Agriculture 2024',
      amount: 8000,
      status: 'Suivi',
    },
  ]);

  updateField<K extends keyof BeneficiaryDetailsData>(
    key: K,
    value: BeneficiaryDetailsData[K],
  ): void {
    this.form.update(current => ({
      ...current,
      [key]: value,
    }));
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;

    this.selectedFile.set(file);
  }

  removeFile(input: HTMLInputElement): void {
    this.selectedFile.set(null);
    input.value = '';
  }

  cancel(): void {
    this.router.navigate(['/beneficiaries']);
  }

  // CONFIRMATION D'ENREGISTREMENT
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

  save(): void {
    const data = {
      ...this.form(),
      riskFile: this.selectedFile(),
    };

    console.log('Données du bénéficiaire :', data);

    // À remplacer par l'appel au service API.
    this.router.navigate(['/beneficiaries']);
  }
}
