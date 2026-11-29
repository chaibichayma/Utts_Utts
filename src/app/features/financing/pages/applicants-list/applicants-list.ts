
import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import { AppButton } from '../../../../shared/components/app-button/app-button';
import { SearchField } from '../../../../shared/components/search-field/search-field';
import { DataTablePagination } from '../../../../shared/components/data-table-pagination/data-table-pagination';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { InfoNote } from '../../../../shared/components/info-note/info-note';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { TableColumn } from '../../../../core/models/financing.model';

interface ApplicantRow {
  firstName: string;
  lastName: string;
  cin: string;
  governorate: string;
  project: string;
  source: string;
  campaign: string;
  amount: number;
  financingLine: string;
  status: string;
  repayment: number | null;
}

@Component({
  selector: 'app-applicants-list',
  standalone: true,
  imports: [
    AppButton,
    SearchField,
    DataTablePagination,
    EmptyState,
    ReadonlyField,
    PageHeader,
    StatusBadge,
    SummaryHeader,
    SelectField,
    InfoNote,
    DataTable,
  ],
  templateUrl: './applicants-list.html',
  styleUrl: './applicants-list.css'
})
export class ApplicantsList {

  private readonly router = inject(Router);

  // --------------------------------------------------
  // FILTERS
  // --------------------------------------------------

  readonly searchTerm = signal('');

  readonly selectedStatus = signal('Tous');

  readonly selectedCampaign = signal('');
  readonly selectedSource = signal('');
  readonly applicantColumns: TableColumn[] = [
  {
  key: 'fullName',
  label: 'NOM ET PRÉNOM',
  type: 'applicant',
  secondaryKey: 'subtitle',
  width: '18%',
},
  {
    key: 'cin',
    label: 'CIN',
    width: '9%',
  },
  {
    key: 'governorate',
    label: 'GOUV.',
    width: '7%',
  },
  {
    key: 'project',
    label: 'PROJET',
    secondaryKey: 'source',
    width: '17%',
  },
  {
    key: 'campaign',
    label: 'CAMPAGNE',
    width: '11%',
  },
  {
    key: 'amount',
    label: 'ALLOUÉ',
    type: 'amount',
    width: '10%',
  },
  {
    key: 'financingLine',
    label: 'LIGNE',
    width: '10%',
  },
  {
    key: 'status',
    label: 'STATUT',
    type: 'status',
    width: '9%',
  },
  {
    key: 'repayment',
    label: 'REMBOURS.',
    type: 'repayment',
    sortable: false,
    width: '12%',
  },
];

readonly applicantTableRows = computed(() =>
  this.visibleApplicants().map(applicant => ({
    ...applicant,
    fullName: `${applicant.firstName} ${applicant.lastName}`,
    initials: `${applicant.firstName.charAt(0)}${applicant.lastName.charAt(0)}`,
    subtitle: 'Dossier individuel',
    repaymentNote:
      applicant.cin === '11582409' ? 'Contentieux ouvert' : '',
  }))
);

openApplicantRow(row: object): void {
  const applicant = row as ApplicantRow;
  this.openApplicant(applicant);
}
  // --------------------------------------------------
  // PAGINATION
  // --------------------------------------------------
  readonly applicantSortKey = signal('');
readonly applicantSortDirection = signal<'asc' | 'desc'>('asc');

onSortChange(event: { key: string; direction: 'asc' | 'desc' }): void {
  this.applicantSortKey.set(event.key);
  this.applicantSortDirection.set(event.direction);
  this.currentPage.set(1);
}
  readonly currentPage = signal(1);
  
  readonly pageSize = 6;

  // --------------------------------------------------
  // STATUS OPTIONS
  // --------------------------------------------------

  readonly statuses = [
    'Tous',
    'Saisi',
    'En étude',
    'Retourné',
    'En attente',
    'Accordé',
    'Refusé',
    'Suivi',
    'Recouvrement',
    'Clôturé'
  ];

  // --------------------------------------------------
  // DEMO DATA
  // --------------------------------------------------

  readonly applicants: ApplicantRow[] = [
    {
      firstName: 'Salma',
      lastName: 'Gharbi',
      cin: '11740682',
      governorate: 'Sfax',
      project: 'Atelier de tissage',
      source: 'BTS / UTSS + Fonds UTSS',
      campaign: 'Artisanat 2026',
      amount: 12000,
      financingLine: 'Hybride',
      status: 'Suivi',
      repayment: 25
    },
    {
      firstName: 'Nader',
      lastName: 'Kammoun',
      cin: '11659247',
      governorate: 'Sfax',
      project: 'Maintenance agricole',
      source: 'BTS / UTSS',
      campaign: 'Initiative 2025',
      amount: 9000,
      financingLine: 'Remboursable',
      status: 'Recouvrement',
      repayment: 40
    },
    {
      firstName: 'Rim',
      lastName: 'Jallouli',
      cin: '11830754',
      governorate: 'Sfax',
      project: 'Pâtisserie artisanale',
      source: 'Fonds UTSS',
      campaign: 'Initiative 2026',
      amount: 5000,
      financingLine: 'Non remboursable',
      status: 'Suivi',
      repayment: null
    },
    {
      firstName: 'Hatem',
      lastName: 'Louati',
      cin: '11582409',
      governorate: 'Sfax',
      project: 'Atelier de soudure',
      source: 'BTS / UTSS',
      campaign: 'Initiative 2024',
      amount: 15000,
      financingLine: 'Remboursable',
      status: 'Recouvrement',
      repayment: 15
    },
    {
      firstName: 'Ines',
      lastName: 'Mezghani',
      cin: '11948328',
      governorate: 'Sfax',
      project: 'Couture et broderie',
      source: 'BTS / UTSS + Fonds UTSS',
      campaign: 'Artisanat 2026',
      amount: 10000,
      financingLine: 'Hybride',
      status: 'Suivi',
      repayment: 50
    },
    {
      firstName: 'Walid',
      lastName: 'Daoud',
      cin: '11479030',
      governorate: 'Sfax',
      project: 'Réparation de cycles',
      source: 'BTS / UTSS',
      campaign: 'Initiative 2025',
      amount: 6000,
      financingLine: 'Remboursable',
      status: 'Recouvrement',
      repayment: 60
    },
    {
      firstName: 'Ahmed',
      lastName: 'Ben Ali',
      cin: '07421863',
      governorate: 'Tunis',
      project: 'Atelier de menuiserie',
      source: 'BTS / UTSS',
      campaign: 'Artisanat 2026',
      amount: 12000,
      financingLine: 'Hybride',
      status: 'Accordé',
      repayment: 25
    },
    {
      firstName: 'Meriem',
      lastName: 'Trabelsi',
      cin: '10823451',
      governorate: 'Sousse',
      project: 'Commerce alimentaire',
      source: 'Fonds UTSS',
      campaign: 'Initiative 2026',
      amount: 7000,
      financingLine: 'Remboursable',
      status: 'En étude',
      repayment: 0
    }
  ];

  // --------------------------------------------------
  // FILTERED APPLICANTS
  // --------------------------------------------------

  readonly filteredApplicants = computed(() => {
    const search = this.searchTerm()
      .trim()
      .toLowerCase();

    return this.applicants.filter(applicant => {
      const fullName =
        `${applicant.firstName} ${applicant.lastName}`
          .toLowerCase();

      const matchesSearch =
        !search ||
        fullName.includes(search) ||
        applicant.cin.includes(search) ||
        applicant.project.toLowerCase().includes(search);

      const matchesStatus =
        this.selectedStatus() === 'Tous' ||
        applicant.status === this.selectedStatus();

      
  const matchesCampaign =
  !this.selectedCampaign() ||
  this.selectedCampaign() === 'Toutes' ||
  applicant.campaign === this.selectedCampaign();

const matchesSource =
  !this.selectedSource() ||
  this.selectedSource() === 'Toutes' ||
  applicant.source.includes(this.selectedSource());

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCampaign &&
        matchesSource
      );
    });
  });

  // --------------------------------------------------
  // PAGINATED DATA
  // --------------------------------------------------

  readonly visibleApplicants = computed(() => {
    const start =
      (this.currentPage() - 1) * this.pageSize;

    return this.filteredApplicants().slice(
      start,
      start + this.pageSize
    );
  });

  // --------------------------------------------------
  // STATISTICS
  // --------------------------------------------------

  readonly recouvrementCount = computed(() =>
    this.applicants.filter(
      applicant => applicant.status === 'Recouvrement'
    ).length
  );

  // --------------------------------------------------
  // SEARCH
  // --------------------------------------------------

  updateSearch(value: string): void {
    this.searchTerm.set(value);
    this.currentPage.set(1);
  }
  
  // --------------------------------------------------
// RÉINITIALISER LES FILTRES
// --------------------------------------------------

resetFilters(): void {
  this.searchTerm.set('');
  this.selectedStatus.set('Tous');
  this.selectedCampaign.set('');
  this.selectedSource.set('');
  this.currentPage.set(1);
  this.applicantSortKey.set('');
  this.applicantSortDirection.set('asc');
}
  // --------------------------------------------------
  // FILTER ACTIONS
  // --------------------------------------------------

  selectStatus(status: string): void {
    this.selectedStatus.set(status);
    this.currentPage.set(1);
  }

  selectCampaign(event: Event): void {
    const value =
      (event.target as HTMLSelectElement).value;

    this.selectedCampaign.set(value);
    this.currentPage.set(1);
  }

  selectSource(event: Event): void {
    const value =
      (event.target as HTMLSelectElement).value;

    this.selectedSource.set(value);
    this.currentPage.set(1);
  }

  // --------------------------------------------------
  // PAGINATION
  // --------------------------------------------------

  onPageChange(page: number): void {
    this.currentPage.set(page);
  }

  // --------------------------------------------------
  // NAVIGATION
  // --------------------------------------------------

  openApplicant(applicant: ApplicantRow): void {
    this.router.navigate([
      '/financing/applicant',
      applicant.cin
    ]);
  }

  newApplicant(): void {
    this.router.navigate([
      '/financing/new-dossier'
    ]);
  }

  // --------------------------------------------------
  // FORMAT
  // --------------------------------------------------

  formatAmount(amount: number): string {
    return new Intl.NumberFormat('fr-FR')
      .format(amount) + ' DT';
  }
}
