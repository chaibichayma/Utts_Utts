
import {
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';

import { FinancingService } from '../../../../core/services/financing.service';
import { Applicant, TableColumn } from '../../../../core/models/financing.model';

import { FormSection } from '../../../../shared/components/form-section/form-section';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { ProfileHeader } from '../../../../shared/components/profile-header/profile-header';
import { AllocationBar } from '../../../../shared/components/allocation-bar/allocation-bar';
import { StatsSummary } from '../../../../shared/components/stats-summary/stats-summary';
import { ProgressSummary } from '../../../../shared/components/progress-summary/progress-summary';
import { DataTablePagination } from '../../../../shared/components/data-table-pagination/data-table-pagination';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { InfoNote } from '../../../../shared/components/info-note/info-note';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { RepaymentProgress } from '../../../../shared/components/repayment-progress/repayment-progress';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';

interface ApplicantDetailsData extends Applicant {
  firstName?: string;
  lastName?: string;
  firstNameAr?: string;
  lastNameAr?: string;
  sex?: string;
  birthDate?: string;
  email?: string;
  address?: string;
  addressAr?: string;
  locality?: string;

  campaign?: string;
  projectTitle?: string;
  projectTitleAr?: string;
  activitySector?: string;
  activitySectorAr?: string;
  specialty?: string;
  specialtyAr?: string;
  experience?: string;
  experienceAr?: string;
  equipment?: string;
  equipmentAr?: string;
  expectedJobs?: number;
  workshopSurface?: string;

  allocatedAmount?: number;
  financingLine?: string;
  interestRate?: string;
  refundableAmount?: number;
  grantAmount?: number;

  guarantorName?: string;
  guarantorNameAr?: string;
  guarantorCin?: string;
  guarantorPhone?: string;
  guarantorAddress?: string;
  guarantorAddressAr?: string;
  guarantorProfession?: string;
  guarantorProfessionAr?: string;
  guarantorEmployer?: string;
  guarantorEmployerAr?: string;
  guarantorRib?: string;
}

interface Installment {
  number: number;
  date: string;
  amount: number;
  status: 'Réglée' | 'À venir · prochaine' | 'À venir';
}

interface ApplicantDocument {
  title: string;
  titleAr: string;
  details: string;
  date: string;
}

interface FieldVisit {
  date: string;
  description: string;
  descriptionAr: string;
  status: 'Effectuée' | 'Planifiée';
}

@Component({
  selector: 'app-applicant-details',
  standalone: true,
  imports: [
    FormSection,
    ReadonlyField,
    ProfileHeader,
    AllocationBar,
    StatsSummary,
    ProgressSummary,
    DataTablePagination,
    DataTable,
    AppButton,
    InfoNote,
    EmptyState,
    RepaymentProgress,
    StatusBadge,
  ],
  templateUrl: './applicant-details.html',
  styleUrl: './applicant-details.css',
})
export class ApplicantDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly financingService = inject(FinancingService);

  readonly cin = this.route.snapshot.paramMap.get('cin') ?? '';

  readonly applicant = signal<ApplicantDetailsData | null>(
    this.financingService.searchApplicant(this.cin) as ApplicantDetailsData | null
  );

  readonly currentPage = signal(1);
  readonly pageSize = 8;

  readonly person = computed(() => this.applicant());

onPageChange(page: number): void {
  this.currentPage.set(page);
}
  readonly installmentTableRows = computed(() =>
  this.visibleInstallments().map(item => ({
    ...item,
    displayNumber: item.number.toString().padStart(2, '0'),
  }))
);

  readonly installmentColumns: TableColumn[] = [
  {
    key: 'displayNumber',
    label: 'N° DE TRAITE',
    width: '25%',
  },
  {
    key: 'date',
    label: 'DATE',
    width: '25%',
  },
  {
    key: 'amount',
    label: 'MONTANT',
    type: 'amount',
    width: '25%',
  },
  {
    key: 'status',
    label: 'STATUT',
    type: 'status',
    width: '25%',
    sortable: false,
  },
];

  // --------------------------------------------------
  // REMBOURSEMENT
  // --------------------------------------------------

  readonly installments: Installment[] = Array.from(
    { length: 24 },
    (_, index) => {
      const date = new Date(2026, 4 + index, 1);

      let status: Installment['status'] = 'À venir';

      if (index < 6) {
        status = 'Réglée';
      } else if (index === 6) {
        status = 'À venir · prochaine';
      }

      return {
        number: index + 1,
        date: date.toLocaleDateString('fr-FR'),
        amount: 350,
        status,
      };
    }
  );

  readonly visibleInstallments = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;

    return this.installments.slice(
      start,
      start + this.pageSize
    );
  });

  // Nombre de la dernière échéance affichée sur la page
readonly endInstallment = computed(() =>
  Math.min(
    this.currentPage() * this.pageSize,
    this.installments.length
  )
);

  readonly paidAmount = computed(() =>
    this.installments
      .filter(item => item.status === 'Réglée')
      .reduce((total, item) => total + item.amount, 0)
  );

  readonly remainingAmount = computed(() =>
    this.refundableAmount - this.paidAmount()
  );

  readonly repaymentPercentage = computed(() =>
    this.refundableAmount > 0
      ? Math.round((this.paidAmount() / this.refundableAmount) * 100)
      : 0
  );

  readonly refundableAmount = 8400;

  readonly repaymentStats = computed(() => [
    {
      label: 'Montant remboursable',
      value: this.formatAmount(this.refundableAmount),
    },
    {
      label: 'Réglé · 6 traites',
      value: this.formatAmount(this.paidAmount()),
    },
    {
      label: 'Solde restant',
      value: this.formatAmount(this.remainingAmount()),
    },
    {
      label: 'Remboursement',
      value: `${this.repaymentPercentage()} %`,
    },
  ]);

  // --------------------------------------------------
  // FINANCEMENT
  // --------------------------------------------------

  readonly fundingSources = [
    {
      label: 'BTS / UTSS',
      percentage: 70,
      amount: '8 400 DT',
    },
    {
      label: 'Fonds UTSS',
      percentage: 30,
      amount: '3 600 DT',
    },
  ];

  // --------------------------------------------------
  // SUIVI TERRAIN
  // --------------------------------------------------

  readonly fieldVisits: FieldVisit[] = [
    {
      date: '15/05/2026',
      description: "Installation de l'atelier",
      descriptionAr: 'تهيئة الورشة',
      status: 'Effectuée',
    },
    {
      date: '12/10/2026',
      description: 'Contrôle des équipements',
      descriptionAr: 'مراقبة المعدات',
      status: 'Effectuée',
    },
    {
      date: '10/11/2026',
      description: 'Suivi de la production',
      descriptionAr: 'متابعة الإنتاج',
      status: 'Planifiée',
    },
  ];

  readonly fieldProgress = 65;

  // --------------------------------------------------
  // DOCUMENTS
  // --------------------------------------------------

  readonly documents: ApplicantDocument[] = [
    {
      title: 'CIN du demandeur · recto / verso',
      titleAr: 'بطاقة تعريف طالب التمويل',
      details: 'PDF · 2 pages · 420 Ko',
      date: '20/04/2026',
    },
    {
      title: 'Justificatif de domicile',
      titleAr: 'شهادة إقامة',
      details: 'PDF · 1 page · 186 Ko',
      date: '20/04/2026',
    },
    {
      title: 'Devis des équipements',
      titleAr: 'عروض أسعار المعدات',
      details: 'PDF · 3 pages · 780 Ko',
      date: '22/04/2026',
    },
    {
      title: 'Convention de financement signée',
      titleAr: 'اتفاقية التمويل الممضاة',
      details: 'PDF · 5 pages · 1,2 Mo',
      date: '28/04/2026',
    },
    {
      title: 'CIN et engagement du garant',
      titleAr: 'بطاقة تعريف والتزام الضامن',
      details: 'PDF · 3 pages · 640 Ko',
      date: '28/04/2026',
    },
    {
      title: 'Rapport de visite terrain',
      titleAr: 'تقرير الزيارة الميدانية',
      details: 'PDF · 2 pages · 930 Ko',
      date: '12/10/2026',
    },
  ];

  // --------------------------------------------------
  // FINANCIAL VALUES
  // --------------------------------------------------

  get allocatedAmount(): number {
    return this.person()?.allocatedAmount ?? 12000;
  }

  get grantAmount(): number {
    return this.person()?.grantAmount ?? 3600;
  }

  get refundableAmountFromPerson(): number {
    return this.person()?.refundableAmount ?? 8400;
  }

  // --------------------------------------------------
  // ACTIONS
  // --------------------------------------------------

  formatAmount(amount: number): string {
    return new Intl.NumberFormat('fr-FR').format(amount) + ' DT';
  }

  changePage(page: number): void {
    this.currentPage.set(page);
  }

  sendReminderSms(): void {
    console.log('Envoi du SMS de rappel à', this.person()?.phone);
  }

  changeStatus(): void {
    console.log('Changer le statut du dossier', this.person()?.dossier);
  }

  sendWarning(): void {
    console.log('Envoyer un huissier pour', this.person()?.fullName);
  }

  viewDocument(document: ApplicantDocument): void {
    console.log('Consulter le document :', document.title);
  }

  goBack(): void {
    this.router.navigate(['/financing/search-cin']);
  }
}
