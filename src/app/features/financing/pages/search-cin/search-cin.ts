import { Component, computed, inject, signal } from '@angular/core';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { FinancingService } from '../../../../core/services/financing.service';
import { Router } from '@angular/router';

import {
  Applicant,
  Guarantor,
  TableColumn,
} from '../../../../core/models/financing.model';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { SearchField } from '../../../../shared/components/search-field/search-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';

@Component({
  selector: 'app-search-cin',
  standalone: true,
  imports: [
    AppCard,
    PageHeader,
    SearchField,
    DataTable,
    EmptyState,
  ],
  templateUrl: './search-cin.html',
  styleUrl: './search-cin.css',
})
export class SearchCin {

  private readonly financingService = inject(FinancingService);
  private readonly router = inject(Router);

  // Search values
  readonly applicantCin = signal('07421863');
  readonly guarantorCin = signal('05689214');

  // Applicant
  readonly applicant = signal<Applicant | null>(
    this.financingService.searchApplicant('07421863')
  );

  readonly applicantSearched = signal(true);
  readonly applicantError = signal('');

  // Guarantor
  readonly guarantor = signal<Guarantor | null>(
    this.financingService.searchGuarantor('05689214')
  );

  readonly guarantorSearched = signal(true);
  readonly guarantorError = signal('');

  // Generic table configuration
  readonly financingColumns: TableColumn[] = [
    {
      key: 'project',
      label: 'Projet',
      width: '36%',
      secondaryKey: 'reference',
    },
    {
      key: 'source',
      label: 'Source',
      width: '16%',
    },
    {
      key: 'amount',
      label: 'Montant',
      type: 'amount',
    },
    {
      key: 'status',
      label: 'Statut',
      type: 'status',
    },
    {
      key: 'date',
      label: 'Date',
    },
    {
      key: 'action',
      label: 'Accès',
      type: 'action',
    },
  ];

  // Computed information
  readonly applicantProjectCount = computed(
    () => this.applicant()?.financings.length ?? 0
  );

  readonly guarantorProjectCount = computed(
    () => this.guarantor()?.financings.length ?? 0
  );

  readonly guarantorTotal = computed(() =>
    this.guarantor()?.financings.reduce(
      (total, item) => total + item.amount,
      0
    ) ?? 0
  );

  // Applicant search
  searchApplicant(cin: string): void {
  const value = cin.trim();

  this.applicantCin.set(value);
  this.applicantError.set('');

  // CIN incorrect ou inexistant : afficher EmptyState
  if (!/^\d{8}$/.test(value)) {
    this.applicant.set(null);
    this.applicantSearched.set(true);
    return;
  }

  this.applicant.set(
    this.financingService.searchApplicant(value)
  );

  this.applicantSearched.set(true);
}
  // Guarantor search
 searchGuarantor(cin: string): void {
  const value = cin.trim();

  this.guarantorCin.set(value);
  this.guarantorError.set('');

  // CIN incorrect ou inexistant : afficher EmptyState
  if (!/^\d{8}$/.test(value)) {
    this.guarantor.set(null);
    this.guarantorSearched.set(true);
    return;
  }

  this.guarantor.set(
    this.financingService.searchGuarantor(value)
  );

  this.guarantorSearched.set(true);
}
  formatAmount(amount: number): string {
    return new Intl.NumberFormat('fr-FR').format(amount) + ' DT';
  }

  openFinancingDetails(row: object): void {
    console.log('Financement sélectionné :', row);
  }

  // Navigation vers la fiche du demandeur
openApplicantDetails(): void {
  const person = this.applicant();

  if (!person) {
    return;
  }

  this.router.navigate([
    '/financing/applicant',
    person.cin
  ]);
}
}