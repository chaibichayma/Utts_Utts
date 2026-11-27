
import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

import { TableColumn } from '../../../../core/models/financing.model';

import { AppButton } from '../../../../shared/components/app-button/app-button';
import { SearchField } from '../../../../shared/components/search-field/search-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { DataTablePagination } from '../../../../shared/components/data-table-pagination/data-table-pagination';
import { Guarantor } from '../../../../core/models/guarantor.model';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { InfoNote } from '../../../../shared/components/info-note/info-note';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';



@Component({
  selector: 'app-guarantors',
  standalone: true,
  imports: [
    AppButton,
    SearchField,
    DataTable,
    DataTablePagination,
    PageHeader,
    InfoNote,
    StatusBadge,
    SummaryHeader,
    SelectField,
    ReadonlyField,
  ],
  templateUrl: './guarantors.html',
  styleUrl: './guarantors.css',
})
export class Guarantors {
  constructor(private router: Router) {}
  readonly Math = Math;

  readonly governorate = 'Sfax';

  readonly columns: TableColumn[] = [
    {
      key: 'fullName',
      label: 'NOM ET PRÉNOM · FR',
      width: '15%',
    },
    {
      key: 'fullNameAr',
      label: 'NOM ET PRÉNOM · AR',
      width: '14%',
    },
    {
      key: 'cin',
      label: 'CIN',
      width: '10%',
    },
    {
      key: 'profession',
      label: 'PROFESSION',
      width: '14%',
    },
    {
      key: 'employer',
      label: 'EMPLOYEUR',
      width: '16%',
    },
    {
      key: 'phone',
      label: 'TÉLÉPHONE',
      width: '15%',
    },
    {
      key: 'guaranteedProjects',
      label: 'PROJETS GARANTIS',
      width: '16%',
    },
    {
  key: 'action',
  label: 'ACTION',
  type: 'action',
  width: '12%',
},
  ];

  // Données fictives de démonstration
  readonly guarantors = signal<Guarantor[]>([
    {
      id: 1,
      fullName: 'Mourad Gharbi',
      fullNameAr: 'مراد الغربي',
      cin: '05718924',
      profession: 'Enseignant',
      employer: "Ministère de l'Éducation",
      phone: '+216 97 654 321',
      delegation: 'Sfax Sud',
      guaranteedProjects: 1,
    },
    {
      id: 2,
      fullName: 'Hichem Bouzid',
      fullNameAr: 'هشام بوزيد',
      cin: '04361287',
      profession: 'Technicien',
      employer: 'STEG',
      phone: '+216 98 231 764',
      delegation: 'Sfax Ville',
      guaranteedProjects: 2,
    },
    {
      id: 3,
      fullName: 'Leila Karray',
      fullNameAr: 'ليلى القراي',
      cin: '07052641',
      profession: 'Infirmière',
      employer: 'Hôpital Hédi Chaker',
      phone: '+216 55 874 209',
      delegation: 'Sfax Sud',
      guaranteedProjects: 1,
    },
    {
      id: 4,
      fullName: 'Samir Fourati',
      fullNameAr: 'سمير الفراتي',
      cin: '06194853',
      profession: 'Comptable',
      employer: "Banque de l'Habitat",
      phone: '+216 22 640 915',
      delegation: 'Sfax Ville',
      guaranteedProjects: 1,
    },
    {
      id: 5,
      fullName: 'Rim Zouari',
      fullNameAr: 'ريم الزواري',
      cin: '08437216',
      profession: 'Pharmacienne',
      employer: 'Pharmacie privée',
      phone: '+216 96 118 372',
      delegation: 'Agareb',
      guaranteedProjects: 1,
    },
    {
      id: 6,
      fullName: 'Nabil Chtourou',
      fullNameAr: 'نبيل الشطورو',
      cin: '03925746',
      profession: 'Agent municipal',
      employer: 'Commune de Sfax',
      phone: '+216 50 782 341',
      delegation: 'Sakiet Ezzit',
      guaranteedProjects: 2,
    },
  ]);

  // Recherche et filtres
  readonly searchText = signal('');
  readonly selectedProfession = signal('Toutes');
  readonly selectedDelegation = signal('Toutes');

  // Pagination
  readonly currentPage = signal(1);
  readonly pageSize = 7;

  // Professions disponibles
  readonly professions = computed(() => [
    ...new Set(
      this.guarantors().map(guarantor => guarantor.profession)
    ),
  ]);

  onProfessionChange(value: string): void {
  this.selectedProfession.set(value);
}

onDelegationChange(value: string): void {
  this.selectedDelegation.set(value);
}

  readonly displayedEndIndex = computed(() =>
  Math.min(
    this.currentPage() * this.pageSize,
    this.filteredGuarantors().length
  )
);

  // Délégations disponibles
  readonly delegations = computed(() => [
    ...new Set(
      this.guarantors().map(guarantor => guarantor.delegation)
    ),
  ]);

  // Filtrage
  readonly filteredGuarantors = computed(() => {
    const search = this.searchText().trim().toLowerCase();

    return this.guarantors().filter(guarantor => {
      const matchesSearch =
        !search ||
        guarantor.fullName.toLowerCase().includes(search) ||
        guarantor.fullNameAr.includes(search) ||
        guarantor.cin.includes(search);

      const matchesProfession =
        this.selectedProfession() === 'Toutes' ||
        guarantor.profession === this.selectedProfession();

      const matchesDelegation =
        this.selectedDelegation() === 'Toutes' ||
        guarantor.delegation === this.selectedDelegation();

      return matchesSearch && matchesProfession && matchesDelegation;
    });
  });

  // Nombre total de projets garantis
  readonly totalGuaranteedProjects = computed(() =>
    this.filteredGuarantors().reduce(
      (total, guarantor) => total + guarantor.guaranteedProjects,
      0
    )
  );

  // Pagination
  readonly paginatedGuarantors = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;

    return this.filteredGuarantors().slice(
      start,
      start + this.pageSize
    );
  });

  onSearchChange(value: string): void {
    this.searchText.set(value);
    this.currentPage.set(1);
  }

  onSearch(value: string): void {
    this.searchText.set(value);
    this.currentPage.set(1);
  }

 

  changePage(page: number): void {
    this.currentPage.set(page);
  }

  newGuarantor(): void {
    this.router.navigate(['/guarantors/new']);
  }

  openGuarantor(row: object): void {
    const guarantor = row as Guarantor;

    this.router.navigate(['/guarantors', guarantor.cin]);
  }
}
