
import {
  Component,
  computed,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { DatePipe } from '@angular/common';

import { AppButton } from '../../../../shared/components/app-button/app-button';
import { FormSection } from '../../../../shared/components/form-section/form-section';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { ChoiceCard } from '../../../../shared/components/choice-card/choice-card';
import { InfoAlert } from '../../../../shared/components/info-alert/info-alert';
import { FileUpload } from '../../../../shared/components/file-upload/file-upload';
import { WizardStepper } from '../../../../shared/components/wizard-stepper/wizard-stepper';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SummarySection } from '../../../../shared/components/summary-section/summary-section';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { InfoNote } from '../../../../shared/components/info-note/info-note';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { TableColumn } from '../../../../core/models/financing.model';
import { ToggleField } from '../../../../shared/components/toggle-field/toggle-field';

interface DossierForm {
  source: string;
  campaign: string;
  financingLine: string;

  firstName: string;
  lastName: string;
  firstNameAr: string;
  lastNameAr: string;
  sex: string;
  birthDate: string;
  cin: string;
  phone: string;
  email: string;
  address: string;
  addressAr: string;
  governorate: string;
  delegation: string;
  locality: string;

  projectTitle: string;
  projectTitleAr: string;
  activitySector: string;
  specialty: string;
  interventionAxis: string;
  observation: string;
  observationAr: string;
  equipment: string;
  equipmentAr: string;
  expectedJobs: string;
  workshopSurface: string;
  experienceYears: string;

  requestedAmount: string;
  interestRate: string;

  repaymentYears: string;
  repaymentMonths: string;
  firstPaymentDate: string;
  installmentsCount: string;
  repaymentPercentage: string;

  hasGuarantor: boolean;
  guarantorName: string;
  guarantorNameAr: string;
  guarantorCin: string;
  guarantorPhone: string;
  guarantorAddress: string;
  guarantorAddressAr: string;
  guarantorProfession: string;
  guarantorEmployer: string;
  guarantorWorkplace: string;
  guarantorRib: string;
}

interface DossierFile {
  name: string;
  size: number;
  date: string;
  status: 'Envoyé' | 'Échec';
}

@Component({
  selector: 'app-new-dossier',
  standalone: true,
  imports: [
    DatePipe,
    PageHeader,
    ReadonlyField,
    AppButton,
    FormSection,
    FormField,
    ChoiceCard,
    InfoAlert,
    FileUpload,
    WizardStepper,
    SelectField,
    SummaryHeader,
    SummarySection,
    StatusBadge,
    InfoNote,
    DataTable,
    ToggleField,
  ],
  templateUrl: './new-dossier.html',
  styleUrl: './new-dossier.css',
})
export class NewDossier {
  private readonly router = inject(Router);

  readonly currentStep = signal(1);
  readonly submitted = signal(false);
  readonly validationMessage = signal('');

  readonly repaymentColumns: TableColumn[] = [
  { key: 'number', label: 'N° DE TRAITE', width: '20%' },
  { key: 'date', label: 'DATE', width: '35%' },
  { key: 'amount', label: 'MONTANT', type: 'amount', width: '25%' },
  { key: 'status', label: 'STATUT', type: 'status', width: '20%' },
];

readonly guarantorProjectsColumns: TableColumn[] = [
  { key: 'applicant', label: 'DEMANDEUR', width: '25%' },
  { key: 'project', label: 'PROJET', width: '30%' },
  { key: 'amount', label: 'MONTANT', type: 'amount', width: '20%' },
  { key: 'status', label: 'STATUT', type: 'status', width: '25%' },
];

readonly documentsColumns: TableColumn[] = [
  { key: 'name', label: 'DOCUMENT', width: '35%' },
  { key: 'size', label: 'TAILLE', width: '20%' },
  { key: 'date', label: 'AJOUTÉ LE', width: '25%' },
  { key: 'status', label: 'STATUT', type: 'status', width: '20%' },
];


  readonly steps = [
    'Source',
    'Identité',
    'Projet',
    'Financement',
    'Remboursement',
    'Garant',
    'Documents',
    'Récapitulatif',
  ];

  readonly form = signal<DossierForm>({
    source: 'support',
    campaign: 'Artisanat 2026',
    financingLine: 'Remboursable (sans intérêts)',

    firstName: 'Salma',
    lastName: 'Gharbi',
    firstNameAr: 'سلمى الغربي',
    lastNameAr: '',
    sex: 'Féminin',
    birthDate: '1988-03-14',
    cin: '07421863',
    phone: '+216 98 123 456',
    email: 'salma.gharbi@example.tn',
    address: '12 rue Ibn Khaldoun, Sfax',
    addressAr: '12 نهج ابن خلدون، صفاقس',
    governorate: 'Sfax',
    delegation: 'Sfax Sud',
    locality: 'El Ain',

    projectTitle: 'Atelier de menuiserie artisanale',
    projectTitleAr: 'ورشة نجارة حرفية',
    activitySector: 'Artisanat',
    specialty: 'Menuiserie',
    interventionAxis: 'Autonomie',
    observation: 'Atelier déjà équipé en partie.',
    observationAr: 'الورشة مجهزة جزئيا.',
    equipment: 'Scie circulaire, ponceuse, établi',
    equipmentAr: 'منشار دائري، آلة صنفرة، طاولة عمل',
    expectedJobs: '3',
    workshopSurface: '45',
    experienceYears: '6',

    requestedAmount: '12000',
    interestRate: '0',

    repaymentYears: '5',
    repaymentMonths: '0',
    firstPaymentDate: '2026-05-01',
    installmentsCount: '60',
    repaymentPercentage: '100',

    hasGuarantor: true,
    guarantorName: 'Mourad Gharbi',
    guarantorNameAr: 'مراد الغربي',
    guarantorCin: '05718294',
    guarantorPhone: '+216 97 654 321',
    guarantorAddress: '8 rue de la Liberté, Sfax',
    guarantorAddressAr: '8 نهج الحرية، صفاقس',
    guarantorProfession: 'Enseignant',
    guarantorEmployer: 'Ministère de l’Éducation',
    guarantorWorkplace: 'Lycée Ibn Rochd, Sfax',
    guarantorRib: '08 006 0123456789012 45',
  });

  readonly uploadedFiles = signal<DossierFile[]>([
  {
    name: 'Traites du bénéficiaire',
    size: 420 * 1024,
    date: '20/04/2026',
    status: 'Envoyé',
  },
  {
    name: 'Convention de financement',
    size: 780 * 1024,
    date: '22/04/2026',
    status: 'Envoyé',
  },
  {
    name: "Tableau d'amortissement",
    size: 640 * 1024,
    date: '22/04/2026',
    status: 'Envoyé',
  },
  {
    name: 'Pièce du garant - reçu',
    size: 1.1 * 1024 * 1024,
    date: '22/04/2026',
    status: 'Envoyé',
  },
  {
    name: 'Pièce du garant - engagement',
    size: 186 * 1024,
    date: '—',
    status: 'Échec',
  },
]);

readonly hasFailedFiles = computed(() =>
  this.uploadedFiles().some(file => file.status === 'Échec')
);

  readonly amount = computed(
    () => Number(this.form().requestedAmount) || 0
  );

  readonly installmentCount = computed(() =>
  Math.max(0, Number(this.form().installmentsCount) || 0)
);

  readonly repaymentRate = computed(
    () => Math.min(100, Math.max(0, Number(this.form().repaymentPercentage) || 0))
  );

  readonly refundableAmount = computed(
    () => this.amount() * this.repaymentRate() / 100
  );

  readonly monthlyPayment = computed(() => {
  const count = this.installmentCount();

  return count > 0
    ? this.refundableAmount() / count
    : 0;
});

  readonly grantAmount = computed(
    () => this.amount() - this.refundableAmount()
  );

  readonly repaymentTableRows = computed<object[]>(() => {
  const schedule = this.repaymentSchedule();

  const rows: object[] = schedule.slice(0, 5).map(item => ({
    number: item.number.toString().padStart(2, '0'),
    date: item.date,
    amount: item.amount,
    status: 'À venir',
  }));

  if (schedule.length > 5) {
    const remainingCount = schedule.length - 5;

    rows.push({
      number: '…',
      date: `${remainingCount} traites supplémentaires`,
      amount: remainingCount * this.monthlyPayment(),
      status: 'À venir',
    });
  }

  return rows;
});

readonly documentsRows = computed<object[]>(() =>
  this.uploadedFiles().map(file => ({
    name: file.name,
    size: this.formatFileSize(file.size),
    date: file.date,
    status: file.status,
  }))
);

readonly guarantorProjectsRows: object[] = [
  {
    id: 1,
    applicant: 'Ahmed Ben Ali',
    project: 'Atelier de couture',
    amount: 8000,
    status: 'Suivi',
  },
];

  readonly fundingPercentage = computed(() => [
    {
      label: 'BTS / UTSS',
      percentage: 70,
      amount: this.amount() * 0.7,
    },
    {
      label: 'Fonds UTSS',
      percentage: 30,
      amount: this.amount() * 0.3,
    },
  ]);

  readonly interventionAxisOptions = [
    'Autonomie',
    "Création d'emploi",
    'Développement local',
  ];

  readonly financingLineOptions = [
  'Remboursable (sans intérêts)',
  'Remboursable (avec intérêts)',
  'Hybride',
  'Subvention non remboursable',
];

readonly repaymentYearOptions = [
  '0', '1', '2', '3', '4', '5'
];

readonly repaymentMonthOptions = [
  '0', '1', '2', '3', '4', '5',
  '6', '7', '8', '9', '10', '11'
];



  readonly repaymentSchedule = computed(() => {
  const count = this.installmentCount();
  const firstDate = this.form().firstPaymentDate;
  const amount = this.monthlyPayment();

  if (!firstDate || count <= 0) {
    return [];
  }

  const [year, month, day] = firstDate.split('-').map(Number);

  return Array.from({ length: count }, (_, index) => {
    const date = new Date(year, month - 1 + index, day);

    return {
      number: index + 1,
      date: date.toLocaleDateString('fr-FR'),
      amount,
    };
  });
});

readonly lastPaymentDate = computed(() => {
  const schedule = this.repaymentSchedule();

  return schedule.length > 0
    ? schedule[schedule.length - 1].date
    : '—';
});

addGuarantor(): void {
  console.log('Ajouter un autre garant');
}

  update<K extends keyof DossierForm>(
    key: K,
    value: DossierForm[K]
  ): void {
    this.form.update(current => ({
      ...current,
      [key]: value,
    }));
  }

  selectSource(value: string): void {
    this.update('source', value);
  }

  onFilesChange(files: File[]): void {
  const newFiles: DossierFile[] = files.map(file => ({
    name: file.name,
    size: file.size,
    date: new Date().toLocaleDateString('fr-FR'),
    status: 'Envoyé',
  }));

  this.uploadedFiles.update(current => [
    ...current.filter(file => file.name !== 'Pièce du garant - engagement'),
    ...newFiles,
  ]);
}

formatFileSize(size: number): string {
  if (size >= 1024 * 1024) {
    return (size / (1024 * 1024)).toLocaleString('fr-FR', {
      maximumFractionDigits: 1,
    }) + ' Mo';
  }

  return Math.round(size / 1024) + ' Ko';
}

// --------------------------------------------------
// STEP 8 : RÉCAPITULATIF
// --------------------------------------------------

readonly summarySource = computed(() => {
  const sources: Record<string, string> = {
    cooperation: 'Projet de coopération',
    regional: 'Financement régional',
    support: 'Fonds de soutien',
    subsidy: 'Subvention du programme',
  };

  return sources[this.form().source] ?? this.form().source;
});

readonly summaryDuration = computed(() => {
  const years = Number(this.form().repaymentYears) || 0;
  const months = Number(this.form().repaymentMonths) || 0;

  return `${years} an${years > 1 ? 's' : ''}` +
    (months ? ` et ${months} mois` : '');
});

readonly summaryInstallments = computed(() => {
  return `${this.installmentCount()} traites de ${this.formatAmount(this.monthlyPayment())}`;
});

readonly summaryFunding = computed(() => {
  return this.fundingPercentage()
    .map(item => `${item.label} ${item.percentage} %`)
    .join(' · ');
});

readonly sentDocumentsCount = computed(() =>
  this.uploadedFiles().filter(file => file.status === 'Envoyé').length
);

readonly failedDocuments = computed(() =>
  this.uploadedFiles().filter(file => file.status === 'Échec')
);

  formatAmount(value: number): string {
    return new Intl.NumberFormat('fr-FR', {
      maximumFractionDigits: 2,
    }).format(value) + ' DT';
  }

  isStepValid(): boolean {
    const data = this.form();

    switch (this.currentStep()) {
      case 1:
        return !!data.source && !!data.campaign && !!data.financingLine;

      case 2:
        return (
          !!data.firstName.trim() &&
          !!data.lastName.trim() &&
          /^\d{8}$/.test(data.cin) &&
          !!data.phone.trim() &&
          !!data.governorate &&
          !!data.delegation
        );

      case 3:
        return !!data.projectTitle.trim() &&
          !!data.activitySector &&
          !!data.specialty;

      case 4:
        return this.amount() > 0;

      case 5:
        return this.installmentCount() > 0 &&
          !!data.firstPaymentDate &&
          this.repaymentRate() > 0;

      case 6:
        return !data.hasGuarantor ||
          (!!data.guarantorName.trim() &&
           /^\d{8}$/.test(data.guarantorCin));

      default:
        return true;
    }
  }

  nextStep(): void {
    this.validationMessage.set('');

    if (!this.isStepValid()) {
      this.validationMessage.set(
        'Veuillez compléter correctement les champs obligatoires avant de continuer.'
      );
      return;
    }

    if (this.currentStep() < 8) {
      this.currentStep.update(step => step + 1);
    }
  }

  previousStep(): void {
    if (this.currentStep() > 1) {
      this.currentStep.update(step => step - 1);
      this.validationMessage.set('');
    }
  }

  goToStep(step: number): void {
    if (step >= 1 && step <= 8) {
      this.currentStep.set(step);
      this.validationMessage.set('');
    }
  }

  saveDraft(): void {
    const draft = {
      form: this.form(),
      uploadedFiles: this.uploadedFiles(),
      currentStep: this.currentStep(),
    };

    localStorage.setItem(
      'utss-new-dossier-draft',
      JSON.stringify(draft)
    );

    this.validationMessage.set('');
    alert('Votre brouillon a été enregistré dans ce navigateur.');
  }

  submitDossier(): void {
    if (!this.isStepValid()) {
      this.validationMessage.set(
        'Veuillez vérifier les informations obligatoires.'
      );
      return;
    }

    this.submitted.set(true);

    localStorage.removeItem('utss-new-dossier-draft');
  }

  cancel(): void {
    this.router.navigate(['/financing/search-cin']);
  }

  newDossier(): void {
    this.currentStep.set(1);
    this.submitted.set(false);
    this.router.navigate(['/financing/new-dossier']);
  }
}
