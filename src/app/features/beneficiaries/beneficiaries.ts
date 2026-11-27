
import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

import { TableColumn } from '../../core/models/financing.model';

import { AppButton } from '../../shared/components/app-button/app-button';
import { SearchField } from '../../shared/components/search-field/search-field';
import { DataTable } from '../../shared/components/data-table/data-table';
import { DataTablePagination } from '../../shared/components/data-table-pagination/data-table-pagination';
import { PageHeader } from '../../shared/components/page-header/page-header';
import { StatusBadge } from '../../shared/components/status-badge/status-badge';
import { InfoNote } from '../../shared/components/info-note/info-note';
import { SummaryHeader } from '../../shared/components/summary-header/summary-header';
import { SelectField } from '../../shared/components/select-field/select-field';
import { ReadonlyField } from '../../shared/components/readonly-field/readonly-field';

interface Beneficiary {
  id: number;
  fullName: string;
  fullNameAr: string;
  cin: string;
  sex: 'Féminin' | 'Masculin';
  phone: string;
  delegation: string;
  dossiers: number;
}

@Component({
  selector: 'app-beneficiaries',
  standalone: true,
  imports: [
    AppButton,
    PageHeader,
    SearchField,
    DataTable,
    DataTablePagination,
    StatusBadge,
    InfoNote,
    SummaryHeader,
    SelectField,
    ReadonlyField,
  ],
  templateUrl: './beneficiaries.html',
  styleUrl: './beneficiaries.css',
})
export class Beneficiaries {
  constructor(private router: Router) {}

  readonly Math = Math;
  readonly governorate = 'Sfax';

  // Colonnes du tableau réutilisable
  readonly columns: TableColumn[] = [
    {
      key: 'fullName',
      label: 'NOM ET PRÉNOM · FR',
      width: '16%',
    },
    {
      key: 'fullNameAr',
      label: 'NOM ET PRÉNOM · AR',
      width: '16%',
    },
    {
      key: 'cin',
      label: 'CIN',
      width: '10%',
    },
    {
      key: 'sex',
      label: 'SEXE',
      width: '12%',
    },
    {
      key: 'phone',
      label: 'TÉLÉPHONE',
      width: '17%',
    },
    {
      key: 'delegation',
      label: 'DÉLÉGATION',
      width: '17%',
    },
    {
      key: 'dossiers',
      label: 'DOSSIERS',
      width: '8%',
    },
    
  ];

  // Données de démonstration
  readonly beneficiaries = signal<Beneficiary[]>([
    {
      id: 1,
      fullName: 'Salma Gharbi',
      fullNameAr: 'سلمى الغربي',
      cin: '07421863',
      sex: 'Féminin',
      phone: '+216 98 123 456',
      delegation: 'Sfax Sud',
      dossiers: 2,
    },
    {
      id: 2,
      fullName: 'Ahmed Ben Ali',
      fullNameAr: 'أحمد بن علي',
      cin: '05218473',
      sex: 'Masculin',
      phone: '+216 99 456 120',
      delegation: 'Sfax Ville',
      dossiers: 1,
    },
    {
      id: 3,
      fullName: 'Fatma Trabelsi',
      fullNameAr: 'فاطمة الطرابلسي',
      cin: '06385927',
      sex: 'Féminin',
      phone: '+216 22 781 904',
      delegation: 'Tinja',
      dossiers: 1,
    },
    {
      id: 4,
      fullName: 'Mohamed Jebali',
      fullNameAr: 'محمد الجبالي',
      cin: '04973152',
      sex: 'Masculin',
      phone: '+216 55 302 786',
      delegation: 'Sakiet Ezzit',
      dossiers: 3,
    },
    {
      id: 5,
      fullName: 'Sana Ayari',
      fullNameAr: 'سناء العياري',
      cin: '08124639',
      sex: 'Féminin',
      phone: '+216 97 650 413',
      delegation: 'Sfax Sud',
      dossiers: 1,
    },
    {
      id: 6,
      fullName: 'Karim Mansour',
      fullNameAr: 'كريم المنصور',
      cin: '03647218',
      sex: 'Masculin',
      phone: '+216 20 913 578',
      delegation: 'Agareb',
      dossiers: 2,
    },
    {
      id: 7,
      fullName: 'Nour Hamdi',
      fullNameAr: 'نور الحمدي',
      cin: '09215376',
      sex: 'Féminin',
      phone: '+216 52 478 031',
      delegation: 'Sfax Ville',
      dossiers: 1,
    },
  ]);

  // Valeurs des filtres
  readonly searchText = signal('');
  readonly selectedSex = signal('Tous');
  readonly selectedDelegation = signal('Toutes');

  // Pagination
  readonly currentPage = signal(1);
  readonly pageSize = 7;

  // Liste des délégations disponibles
  readonly delegations = computed(() => [
    ...new Set(this.beneficiaries().map(item => item.delegation)),
  ]);

  // Filtrage des bénéficiaires
  readonly filteredBeneficiaries = computed(() => {
    const search = this.searchText().trim().toLowerCase();

    return this.beneficiaries().filter(item => {
      const matchesSearch =
        !search ||
        item.fullName.toLowerCase().includes(search) ||
        item.fullNameAr.includes(search) ||
        item.cin.includes(search);

      const matchesSex =
        this.selectedSex() === 'Tous' ||
        item.sex === this.selectedSex();

      const matchesDelegation =
        this.selectedDelegation() === 'Toutes' ||
        item.delegation === this.selectedDelegation();

      return matchesSearch && matchesSex && matchesDelegation;
    });
  });

  // Pagination calculée
  readonly totalPages = computed(() =>
    Math.max(
      1,
      Math.ceil(this.filteredBeneficiaries().length / this.pageSize)
    )
  );

  readonly paginatedBeneficiaries = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;

    return this.filteredBeneficiaries().slice(
      start,
      start + this.pageSize
    );
  });

  // Statistiques
  readonly femaleCount = computed(() =>
    this.filteredBeneficiaries().filter(
      item => item.sex === 'Féminin'
    ).length
  );

  readonly maleCount = computed(() =>
    this.filteredBeneficiaries().filter(
      item => item.sex === 'Masculin'
    ).length
  );

  // Recherche
  onSearchChange(value: string): void {
    this.searchText.set(value);
    this.currentPage.set(1);
  }

  onSearch(value: string): void {
    this.searchText.set(value);
    this.currentPage.set(1);
  }

  // Filtres
  onSexChange(event: Event): void {
    const target = event.target as HTMLSelectElement;

    this.selectedSex.set(target.value);
    this.currentPage.set(1);
  }

  openBeneficiary(row: object): void {
  const beneficiary = row as { cin: string };

  if (!beneficiary.cin) {
    console.error('CIN du bénéficiaire introuvable', row);
    return;
  }

  this.router.navigate(['/beneficiaries', beneficiary.cin]);
}

  onDelegationChange(event: Event): void {
    const target = event.target as HTMLSelectElement;

    this.selectedDelegation.set(target.value);
    this.currentPage.set(1);
  }

  // Pagination
  changePage(page: number): void {
    this.currentPage.set(page);
  }

  // Navigation
  newBeneficiary(): void {
    this.router.navigate(['/beneficiaries/new']);
  }
}
