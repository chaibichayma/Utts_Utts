
import { Component, computed, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { TableColumn } from '../../../../core/models/financing.model';

import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { FormSection } from '../../../../shared/components/form-section/form-section';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface GuarantorDetailsData {
  cin: string;
  cinDeliveryDate: string;
  cinDeliveryPlace: string;

  lastNameFr: string;
  lastNameAr: string;
  firstNameFr: string;
  firstNameAr: string;

  birthDate: string;
  phone: string;

  addressFr: string;
  addressAr: string;

  governorate: string;
  delegation: string;
  locality: string;

  professionFr: string;
  professionAr: string;
  employer: string;
  workplaceAddress: string;
  bankAccount: string;
  socialSecurityNumber: string;
}

interface GuaranteedDossier {
  id: number;
  reference: string;
  applicant: string;
  project: string;
  commitmentDate: string;
  status: string;
}

@Component({
  selector: 'app-guarantor-details',
  standalone: true,
  imports: [
    FormsModule,
    AppButton,
    DataTable,
    PageHeader,
    FormSection,
    FormField,
    SelectField,
    ConfirmationDialog,
  ],
  templateUrl: './guarantor-details.html',
  styleUrl: './guarantor-details.css',
})
export class GuarantorDetails {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {
    const cin = this.route.snapshot.paramMap.get('cin') ?? '';

    const selected = this.demoGuarantors[cin];

    if (selected) {
      this.form.set(selected.form);
      this.dossiers.set(selected.dossiers);
    } else {
      this.form.update(current => ({
        ...current,
        cin,
      }));
    }
  }

  // Données de démonstration associées aux garants
  private readonly demoGuarantors: Record<
    string,
    {
      form: GuarantorDetailsData;
      dossiers: GuaranteedDossier[];
    }
  > = {
    '05718924': {
      form: {
        cin: '05718924',
        cinDeliveryDate: '2012-09-11',
        cinDeliveryPlace: 'Sfax',

        lastNameFr: 'Gharbi',
        lastNameAr: 'الغربي',
        firstNameFr: 'Mourad',
        firstNameAr: 'مراد',

        birthDate: '1979-08-03',
        phone: '+216 97 654 321',

        addressFr: '8 rue de la Liberté, Sfax',
        addressAr: '8 نهج الحرية، صفاقس',

        governorate: 'Sfax',
        delegation: 'Sfax Ville',
        locality: 'Centre-ville',

        professionFr: 'Enseignant',
        professionAr: 'أستاذ',
        employer: "Ministère de l'Éducation",
        workplaceAddress: 'Lycée Ibn Rochd, Sfax',
        bankAccount: '08 006 0123456789012 45',
        socialSecurityNumber: '12 345 678 90',
      },

      dossiers: [
        {
          id: 1,
          reference: 'DOS-2026-0148',
          applicant: 'Salma Gharbi',
          project: 'Atelier de menuiserie artisanale',
          commitmentDate: '24/04/2026',
          status: 'En étude',
        },
      ],
    },

    '04361287': {
      form: {
        cin: '04361287',
        cinDeliveryDate: '',
        cinDeliveryPlace: 'Sfax',
        lastNameFr: 'Bouzid',
        lastNameAr: 'بوزيد',
        firstNameFr: 'Hichem',
        firstNameAr: 'هشام',
        birthDate: '',
        phone: '+216 98 231 764',
        addressFr: '',
        addressAr: '',
        governorate: 'Sfax',
        delegation: 'Sfax Ville',
        locality: '',
        professionFr: 'Technicien',
        professionAr: '',
        employer: 'STEG',
        workplaceAddress: '',
        bankAccount: '',
        socialSecurityNumber: '',
      },
      dossiers: [],
    },
  };

  readonly form = signal<GuarantorDetailsData>({
    cin: '',
    cinDeliveryDate: '',
    cinDeliveryPlace: '',

    lastNameFr: '',
    lastNameAr: '',
    firstNameFr: '',
    firstNameAr: '',

    birthDate: '',
    phone: '',

    addressFr: '',
    addressAr: '',

    governorate: 'Sfax',
    delegation: '',
    locality: '',

    professionFr: '',
    professionAr: '',
    employer: '',
    workplaceAddress: '',
    bankAccount: '',
    socialSecurityNumber: '',
  });

  readonly dossiers = signal<GuaranteedDossier[]>([]);

  readonly guarantorName = computed(
    () =>
      `${this.form().firstNameFr} ${this.form().lastNameFr}`.trim()
  );

  readonly dossierColumns: TableColumn[] = [
    {
      key: 'reference',
      label: 'N° DE DOSSIER',
      width: '17%',
    },
    {
      key: 'applicant',
      label: 'DEMANDEUR',
      width: '17%',
    },
    {
      key: 'project',
      label: 'PROJET',
      width: '26%',
    },
    {
      key: 'commitmentDate',
      label: "DATE D'ENGAGEMENT",
      width: '20%',
    },
    {
      key: 'status',
      label: 'STATUT',
      type: 'status',
      width: '20%',
    },
  ];

  updateField<K extends keyof GuarantorDetailsData>(
    key: K,
    value: GuarantorDetailsData[K],
  ): void {
    this.form.update(current => ({
      ...current,
      [key]: value,
    }));
  }

  cancel(): void {
    this.router.navigate(['/guarantors']);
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
    console.log('Fiche garant à enregistrer :', {
      ...this.form(),
      dossiers: this.dossiers(),
    });

    // À connecter à ton service API pour la sauvegarde réelle.
    this.router.navigate(['/guarantors']);
  }
}
