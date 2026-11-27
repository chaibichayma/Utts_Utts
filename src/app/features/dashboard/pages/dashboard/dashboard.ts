
import { Component, computed, signal } from '@angular/core';

import {
  DashboardFilterBar,
  DashboardFilter,
} from '../../../../shared/components/dashboard/dashboard-filter-bar/dashboard-filter-bar';

import {
  DashboardKpiCard,
} from '../../../../shared/components/dashboard/dashboard-kpi-card/dashboard-kpi-card';

import {
  ChartCard,
} from '../../../../shared/components/dashboard/chart-card/chart-card';

import {
  DonutChart,
  DonutChartItem,
} from '../../../../shared/components/dashboard/donut-chart/donut-chart';

import {
  BarChart,
  BarChartItem,
} from '../../../../shared/components/dashboard/bar-chart/bar-chart';

import {
  HorizontalBarChart,
  HorizontalBarItem,
} from '../../../../shared/components/dashboard/horizontal-bar-chart/horizontal-bar-chart';

import {
  MetricProgressCard,
} from '../../../../shared/components/dashboard/metric-progress-card/metric-progress-card';

import {

  DashboardListItem,
} from '../../../../shared/components/dashboard/dashboard-list-card/dashboard-list-card';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { InfoNote } from '../../../../shared/components/info-note/info-note';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { TableColumn } from '../../../../core/models/financing.model';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DashboardActivityCard } from '../../../../shared/components/app-dashboard-activity-card/dashboard-activity-card';
import { DashboardSectionHeader } from '../../components/dashboard-section-header/dashboard-section-header';
import { DashboardProgressRow } from '../../components/dashboard-progress-row/dashboard-progress-row';
import { DashboardCampaignRow } from '../../components/dashboard-campaign-row/dashboard-campaign-row';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    DashboardFilterBar,
    DashboardKpiCard,
    ChartCard,
    DonutChart,
    BarChart,
    HorizontalBarChart,
    MetricProgressCard,
    PageHeader,
    SummaryHeader,
    InfoNote,
    DataTable,
    AppButton,
    DashboardActivityCard,
    DashboardSectionHeader,
    DashboardProgressRow,
    DashboardCampaignRow,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  // Date et heure
  readonly currentDate = new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date());

  // Filtres
  readonly selectedPeriod = signal('2026');
  readonly selectedRegion = signal('all');

  readonly selectedAnalysisPeriod = signal('2026');
  readonly selectedAnalysisRegion = signal('all');

  readonly topFilters = computed<DashboardFilter[]>(() => [
    {
      key: 'period',
      label: 'Période',
      value: this.selectedPeriod(),
      options: [
        { label: 'Janv. — Sept. 2026', value: '2026' },
        { label: 'Janv. — Déc. 2025', value: '2025' },
        { label: 'Janv. — Déc. 2024', value: '2024' },
      ],
    },
    {
      key: 'region',
      label: 'Région / Gouvernorat',
      value: this.selectedRegion(),
      options: [
        { label: 'Toutes les régions', value: 'all' },
        { label: 'Tunis', value: 'tunis' },
        { label: 'Sfax', value: 'sfax' },
        { label: 'Sousse', value: 'sousse' },
        { label: 'Kairouan', value: 'kairouan' },
      ],
    },
  ]);

  readonly analysisFilters = computed<DashboardFilter[]>(() => [
    {
      key: 'analysisPeriod',
      label: 'Période',
      value: this.selectedAnalysisPeriod(),
      options: [
        { label: 'Janv. — Sept. 2026', value: '2026' },
        { label: 'Janv. — Déc. 2025', value: '2025' },
        { label: 'Janv. — Déc. 2024', value: '2024' },
      ],
    },
    {
      key: 'analysisRegion',
      label: 'Gouvernorat',
      value: this.selectedAnalysisRegion(),
      options: [
        { label: 'Toutes les régions', value: 'all' },
        { label: 'Tunis', value: 'tunis' },
        { label: 'Sfax', value: 'sfax' },
        { label: 'Sousse', value: 'sousse' },
        { label: 'Kairouan', value: 'kairouan' },
      ],
    },
  ]);

  readonly visitColumns: TableColumn[] = [
  { key: 'date', label: 'DATE', width: '15%' },
  { key: 'campaign', label: 'CAMPAGNE', width: '25%' },
  { key: 'governorate', label: 'GOUVERNORAT', width: '20%' },
  { key: 'team', label: 'ÉQUIPE', width: '20%' },
  { key: 'status', label: 'STATUT', type: 'status', width: '20%' },
];

  onTopFilterChange(event: { key: string; value: string }): void {
    if (event.key === 'period') {
      this.selectedPeriod.set(event.value);
    }

    if (event.key === 'region') {
      this.selectedRegion.set(event.value);
    }
  }

  onAnalysisFilterChange(event: { key: string; value: string }): void {
    if (event.key === 'analysisPeriod') {
      this.selectedAnalysisPeriod.set(event.value);
    }

    if (event.key === 'analysisRegion') {
      this.selectedAnalysisRegion.set(event.value);
    }
  }

  // Indicateurs principaux
  readonly kpis = [
    {
      title: 'Échéances à venir',
      arabicLabel: 'الدفعات القادمة',
      value: '128',
      subtitle: 'Dans les 30 prochains jours',
      trend: '+12 ce mois',
      icon: '◷',
      variant: 'primary' as const,
    },
    {
      title: 'Échéances non honorées',
      arabicLabel: 'دفعات غير مسددة',
      value: '34',
      subtitle: 'Montant : 18 450 DT',
      trend: '−6 vs août',
      icon: '⚠',
      variant: 'danger' as const,
    },
    {
      title: 'Traites réglées',
      arabicLabel: 'الأقساط المسددة',
      value: '1 846',
      subtitle: 'Depuis janvier 2026',
      trend: '+8,4%',
      icon: '✓',
      variant: 'success' as const,
    },
    {
      title: 'Traites non réglées',
      arabicLabel: 'الأقساط غير المسددة',
      value: '79',
      subtitle: 'À traiter en priorité',
      trend: '+3 cette sem.',
      icon: '◉',
      variant: 'default' as const,
    },
  ];

  // Financements par source
  readonly fundingSources: DonutChartItem[] = [
    { label: 'BTS / UTSS', value: 48, color: '#24583d' },
    { label: 'Fonds UTSS', value: 27, color: '#528468' },
    { label: 'Apport personnel', value: 15, color: '#cc7165' },
    { label: 'Partenaires', value: 10, color: '#a9b9ad' },
  ];

  // Financements par axe d'intervention
  readonly interventionAxes: BarChartItem[] = [
    { label: 'Autonomie', value: 72, color: '#528468' },
    { label: 'ESS', value: 55, color: '#8eac99' },
    { label: 'Inclusion', value: 44, color: '#24583d' },
    { label: 'Agriculture', value: 37, color: '#a9b9ad' },
    { label: 'Artisanat', value: 28, color: '#d1dcd4' },
  ];

  // Financements par sexe
  readonly genderDistribution: DonutChartItem[] = [
    { label: 'Féminin · أنثى', value: 58, color: '#24583d' },
    { label: 'Masculin · ذكر', value: 42, color: '#cc7165' },
  ];

  // Financements par délégation
  readonly delegations: HorizontalBarItem[] = [
    { label: 'Tunis Médina · تونس المدينة', value: 184 },
    { label: 'Sfax Ville · صفاقس', value: 156 },
    { label: 'Sousse Riadh · سوسة', value: 131 },
    { label: 'Kairouan Nord · القيروان', value: 98 },
    { label: 'Bizerte Nord · بنزرت', value: 77 },
  ];

  // Financements par localité
  readonly localities: HorizontalBarItem[] = [
    { label: 'El Menzah 6 · المنزه', value: 142 },
    { label: 'Sakiet Ezzit · ساقية الزيت', value: 126 },
    { label: 'Msaken · مساكن', value: 108 },
    { label: 'Haffouz · حفوز', value: 85 },
    { label: 'Mateur · ماطر', value: 63 },
  ];

  // Financements par campagne
  readonly campaigns = [
    { name: 'Campagne 2026-A', amount: '184 500 DT', dossiers: 86, rate: 82 },
    { name: 'Campagne 2025-B', amount: '141 200 DT', dossiers: 71, rate: 74 },
    { name: 'Campagne 2025-A', amount: '96 800 DT', dossiers: 49, rate: 68 },
  ];

  // Indicateurs financiers
  readonly budgetRemaining = '257 500 DT';
  readonly budgetPercentage = 65.2;

  readonly repaymentCampaigns = [
    {
      title: 'Campagne ESS 2026-A',
      amount: '98 400 DT / 120 000 DT',
      percentage: 82,
    },
    {
      title: 'Campagne Jeunes 2025-B',
      amount: '74 200 DT / 100 000 DT',
      percentage: 74,
    },
    {
      title: 'Campagne Artisanat 2025-A',
      amount: '51 680 DT / 76 000 DT',
      percentage: 68,
    },
  ];

  readonly overallRepayment = 76;

  // Visites planifiées
  

readonly plannedVisits: DashboardListItem[] = [
  {
    id: 1,
    date: '28 sept. 2026',
    campaign: 'ESS 2026-A',
    governorate: 'Tunis',
    team: 'Équipe Nord',
    status: 'Planifiée',
    statusType: 'info',
  },
  {
    id: 2,
    date: '29 sept. 2026',
    campaign: 'Jeunes 2025-B',
    governorate: 'Sfax',
    team: 'Équipe Centre',
    status: 'Confirmée',
    statusType: 'success',
  },
  {
    id: 3,
    date: '01 oct. 2026',
    campaign: 'Artisanat 2025-A',
    governorate: 'Kairouan',
    team: 'Équipe Centre',
    status: 'À confirmer',
    statusType: 'warning',
  },
  {
    id: 4,
    date: '03 oct. 2026',
    campaign: 'ESS 2026-A',
    governorate: 'Bizerte',
    team: 'Équipe Nord',
    status: 'Planifiée',
    statusType: 'info',
  },
];

readonly upcomingPayments: DashboardListItem[] = [
  {
    id: 1,
    name: 'Ahmed Ben Ali',
    reference: 'TR-2026-184 · 225 DT',
    initials: 'AB',
    date: '28 sept.',
    statusType: 'danger',
  },
  {
    id: 2,
    name: 'Fatma Trabelsi',
    reference: 'TR-2026-209 · 180 DT',
    initials: 'FT',
    date: '30 sept.',
    statusType: 'warning',
  },
  {
    id: 3,
    name: 'Sana Jebali',
    reference: 'TR-2026-227 · 240 DT',
    initials: 'SJ',
    date: '02 oct.',
    statusType: 'info',
  },
];

openPlanning(): void {
  // À connecter à la page du planning
  console.log('Ouverture du planning complet');
}

sendPaymentReminders(): void {
  // À connecter au service de notification
  console.log('Envoi des rappels de paiement');
}




  // Indicateurs de recouvrement
  readonly recoveryProjects = 146;
  readonly litigationProjects = 37;

  readonly recoverySubtitle = '41 dossiers régularisés ce trimestre';
  readonly litigationSubtitle = '9 audiences prévues dans les 30 jours';

}
