
import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

import { TableColumn } from '../../../../core/models/financing.model';

import { AppCard } from '../../../../shared/components/app-card/app-card';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { SearchField } from '../../../../shared/components/search-field/search-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { DataTablePagination } from '../../../../shared/components/data-table-pagination/data-table-pagination';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { InfoNote } from '../../../../shared/components/info-note/info-note';

type CampaignStatus = 'Ouverte' | 'Brouillon' | 'Clôturée';

interface Campaign {
  id: number;
  code: string;
  labelFr: string;
  labelAr: string;
  source: string;
  startDate: string;
  endDate: string;
  visitDays: number;
  status: CampaignStatus;
}

@Component({
  selector: 'app-campaign-list',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    AppButton,
    SearchField,
    DataTable,
    DataTablePagination,
    SelectField,
    InfoNote,
  ],
  templateUrl: './campaign-list.html',
  styleUrl: './campaign-list.css',
})
export class CampaignList {
  readonly searchTerm = signal('');
  readonly selectedStatus = signal('all');
  readonly selectedSource = signal('all');
  readonly currentPage = signal(1);
  readonly pageSize = 5;

  readonly campaigns = signal<Campaign[]>([
    {
      id: 1,
      code: 'CAM-ART-26',
      labelFr: 'Artisanat 2026',
      labelAr: 'الحرف اليدوية 2026',
      source: 'Fonds de soutien',
      startDate: '01/01/2026',
      endDate: '31/12/2026',
      visitDays: 60,
      status: 'Ouverte',
    },
    {
      id: 2,
      code: 'CAM-SVC-26',
      labelFr: 'Services 2026',
      labelAr: 'الخدمات 2026',
      source: 'Fonds de soutien',
      startDate: '15/02/2026',
      endDate: '15/02/2027',
      visitDays: 60,
      status: 'Ouverte',
    },
    {
      id: 3,
      code: 'CAM-ELV-26',
      labelFr: 'Élevage de bétail 2026',
      labelAr: 'تربية الماشية 2026',
      source: 'Financement régional',
      startDate: '01/06/2026',
      endDate: '30/06/2027',
      visitDays: 30,
      status: 'Brouillon',
    },
    {
      id: 4,
      code: 'CAM-AGR-25',
      labelFr: 'Agriculture 2025',
      labelAr: 'الفلاحة 2025',
      source: 'Subvention du programme',
      startDate: '01/03/2025',
      endDate: '31/12/2025',
      visitDays: 45,
      status: 'Clôturée',
    },
    {
      id: 5,
      code: 'CAM-COM-24',
      labelFr: 'Petit commerce 2024',
      labelAr: 'التجارة الصغرى 2024',
      source: 'Projet de coopération',
      startDate: '01/01/2024',
      endDate: '31/12/2024',
      visitDays: 60,
      status: 'Clôturée',
    },
  ]);

  readonly columns: TableColumn[] = [
    { key: 'code', label: 'Code', width: '14%' },
    { key: 'labelFr', label: 'Libellé · FR', width: '16%' },
    { key: 'labelAr', label: 'Libellé · AR', width: '16%' },
    { key: 'source', label: 'Source', width: '14%' },
    {
      key: 'startDate',
      secondaryKey: 'endDate',
      label: 'Période',
      width: '17%',
    },
    { key: 'visitDays', label: 'Visites (jours)', width: '12%' },
    { key: 'status', label: 'Statut', type: 'status', width: '11%' },
  ];

  readonly filteredCampaigns = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const status = this.selectedStatus();
    const source = this.selectedSource();

    return this.campaigns().filter((campaign) => {
      const matchesSearch =
        !term ||
        campaign.code.toLowerCase().includes(term) ||
        campaign.labelFr.toLowerCase().includes(term) ||
        campaign.labelAr.toLowerCase().includes(term);

      const matchesStatus =
        status === 'all' || campaign.status === status;

      const matchesSource =
        source === 'all' || campaign.source === source;

      return matchesSearch && matchesStatus && matchesSource;
    });
  });

  readonly paginatedCampaigns = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;

    return this.filteredCampaigns().slice(
      start,
      start + this.pageSize
    );
  });

  readonly openCount = computed(
    () => this.campaigns().filter((c) => c.status === 'Ouverte').length
  );

  readonly draftCount = computed(
    () => this.campaigns().filter((c) => c.status === 'Brouillon').length
  );

  readonly closedCount = computed(
    () => this.campaigns().filter((c) => c.status === 'Clôturée').length
  );

  constructor(private readonly router: Router) {}

  updateSearch(value: string): void {
    this.searchTerm.set(value);
    this.currentPage.set(1);
  }

  updateStatus(event: Event): void {
    this.selectedStatus.set(
      (event.target as HTMLSelectElement).value
    );
    this.currentPage.set(1);
  }

  updateStatusValue(value: string): void {
  this.selectedStatus.set(value);
}

updateSourceValue(value: string): void {
  this.selectedSource.set(value);
}

  updateSource(event: Event): void {
    this.selectedSource.set(
      (event.target as HTMLSelectElement).value
    );
    this.currentPage.set(1);
  }

  onSearch(value: string): void {
    this.updateSearch(value);
  }

  onPageChange(page: number): void {
    this.currentPage.set(page);
  }

  resetFilters(): void {
    this.searchTerm.set('');
    this.selectedStatus.set('all');
    this.selectedSource.set('all');
    this.currentPage.set(1);
  }

  goToNewCampaign(): void {
    this.router.navigate(['/campaigns/new']);
  }
}
