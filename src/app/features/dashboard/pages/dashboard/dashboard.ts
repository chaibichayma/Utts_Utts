import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import {
  DashboardFilterBar,
  DashboardFilter,
} from '../../../../shared/components/dashboard/dashboard-filter-bar/dashboard-filter-bar';
import { DashboardKpiCard } from '../../../../shared/components/dashboard/dashboard-kpi-card/dashboard-kpi-card';
import { ChartCard } from '../../../../shared/components/dashboard/chart-card/chart-card';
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
import { MetricProgressCard } from '../../../../shared/components/dashboard/metric-progress-card/metric-progress-card';
import { DashboardListItem } from '../../../../shared/components/dashboard/dashboard-list-card/dashboard-list-card';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { InfoNote } from '../../../../shared/components/info-note/info-note';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { TableColumn } from '../../../../core/models/financing.model';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DashboardActivityCard } from '../../../../shared/components/app-dashboard-activity-card/dashboard-activity-card';
import { ToggleField } from '../../../../shared/components/toggle-field/toggle-field';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { RepaymentProgress } from '../../../../shared/components/repayment-progress/repayment-progress';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';

interface GovernorateDashboardData {
  kpis: [string, string, string, string];
  budgetRemaining: string;
  budgetPercentage: number;
  overallRepayment: number;
  recoveryProjects: number;
  litigationProjects: number;
  fundingSources: DonutChartItem[];
  interventionAxes: BarChartItem[];
  genderDistribution: DonutChartItem[];
  delegations: HorizontalBarItem[];
  localities: HorizontalBarItem[];
}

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
    InfoNote,
    ToggleField,
    AppCard,
    DataTable,
    AppButton,
    DashboardActivityCard,
    RepaymentProgress,
    SectionHeading,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private readonly route = inject(ActivatedRoute);

  // Le mode est défini dans app.routes.ts :
  // dashboardMode: 'global' ou dashboardMode: 'governorate'
  readonly dashboardMode =
    this.route.snapshot.data['dashboardMode'] ?? 'global';

  readonly isGovernorateMode = this.dashboardMode === 'governorate';

  readonly currentDate = new Intl.DateTimeFormat('fr-FR', {
  hour: '2-digit',
  minute: '2-digit',
}).format(new Date());

  // Filtres
  readonly selectedPeriod = signal('2026');
  readonly selectedRegion = signal('all');

  readonly selectedAnalysisPeriod = signal('2026');
  readonly selectedAnalysisRegion = signal('all');

  readonly selectedGovernorate = signal('sfax');

  readonly governorates = [
    { label: 'Tunis', value: 'tunis' },
    { label: 'Sfax', value: 'sfax' },
    { label: 'Sousse', value: 'sousse' },
    { label: 'Kairouan', value: 'kairouan' },
  ];

  readonly currentGovernorate = computed(() => {
    return (
      this.governorates.find(
        (governorate) => governorate.value === this.selectedGovernorate(),
      )?.label ?? 'Sfax'
    );
  });

  readonly topFilters = computed<DashboardFilter[]>(() => {
  const filters: DashboardFilter[] = [
    {
      key: 'period',
      label: 'Période',
      value: this.selectedPeriod(),
      options: [
        { label: 'Période : Janv. — Sept. 2026', value: '2026' },
        { label: 'Période : Janv. — Déc. 2025', value: '2025' },
        { label: 'Période : Janv. — Déc. 2024', value: '2024' },
      ],
    },
  ];

  if (!this.isGovernorateMode) {
    filters.push({
      key: 'region',
      label: 'Région / Gouvernorat',
      value: this.selectedRegion(),
      options: [
        { label: 'Région / Gouvernorat : toutes les régions', value: 'all' },
        ...this.governorates,
      ],
    });
  }

  return filters;
});

readonly governorateNote = computed(() =>
  `Données illustratives du périmètre ${this.currentGovernorate()} · بيانات توضيحية خاصة بولاية ${this.currentGovernorate()}`
);

  readonly analysisFilters = computed(() => {
  const filters = [
    {
      key: 'period',
      label: 'Période',
      value: this.selectedAnalysisPeriod(),
      options: [
        { label: 'Janv. — Sept. 2026', value: '2026' },
        { label: 'Janv. — Déc. 2025', value: '2025' },
        { label: 'Janv. — Déc. 2024', value: '2024' },
      ],
    },
  ];

  if (!this.isGovernorateMode) {
    filters.push({
      key: 'governorate',
      label: 'Gouvernorat',
      value: this.selectedAnalysisRegion(),
      options: [
        { label: 'Toutes les régions', value: 'all' },
        { label: 'Tunis', value: 'tunis' },
        { label: 'Sfax', value: 'sfax' },
        { label: 'Sousse', value: 'sousse' },
        { label: 'Kairouan', value: 'kairouan' },
      ],
    });
  }

  return filters;
});

  onTopFilterChange(event: { key: string; value: string }): void {
    if (event.key === 'period') {
      this.selectedPeriod.set(event.value);
    }

    if (event.key === 'region') {
      this.selectedRegion.set(event.value);
    }

    if (event.key === 'governorate') {
      this.selectedGovernorate.set(event.value);
    }
  }

  onAnalysisFilterChange(event: { key: string; value: string }): void {
  if (event.key === 'period') {
    this.selectedAnalysisPeriod.set(event.value);
  }

  if (event.key === 'governorate') {
    this.selectedAnalysisRegion.set(event.value);
  }
}

  // Avancement des campagnes
  readonly campaignProgress = [
    {
      name: 'Artisanat 2026',
      percentage: 62,
      visible: signal(true),
    },
    {
      name: 'Élevage de bétail 2026',
      percentage: 35,
      visible: signal(true),
    },
    {
      name: 'Services 2026',
      percentage: 48,
      visible: signal(true),
    },
    {
      name: 'Agriculture 2025',
      percentage: 81,
      visible: signal(true),
    },
  ];

  // Colonnes du tableau des visites
  readonly visitColumns: TableColumn[] = [
    { key: 'date', label: 'DATE', width: '15%' },
    { key: 'campaign', label: 'CAMPAGNE', width: '25%' },
    { key: 'governorate', label: 'GOUVERNORAT', width: '20%' },
    { key: 'team', label: 'ÉQUIPE', width: '20%' },
    { key: 'status', label: 'STATUT', type: 'status', width: '20%' },
  ];

  // Données globales
  private readonly globalData: GovernorateDashboardData = {
    kpis: ['128', '34', '1 846', '79'],
    budgetRemaining: '257 500 DT',
    budgetPercentage: 65.2,
    overallRepayment: 76,
    recoveryProjects: 146,
    litigationProjects: 37,

    fundingSources: [
      { label: 'BTS / UTSS', value: 48, color: '#24583d' },
      { label: 'Fonds UTSS', value: 27, color: '#528468' },
      { label: 'Apport personnel', value: 15, color: '#cc7165' },
      { label: 'Partenaires', value: 10, color: '#a9b9ad' },
    ],

    interventionAxes: [
      { label: 'Autonomie', value: 72, color: '#528468' },
      { label: 'ESS', value: 55, color: '#8eac99' },
      { label: 'Inclusion', value: 44, color: '#24583d' },
      { label: 'Agriculture', value: 37, color: '#a9b9ad' },
      { label: 'Artisanat', value: 28, color: '#d1dcd4' },
    ],

    genderDistribution: [
      { label: 'Féminin · أنثى', value: 58, color: '#24583d' },
      { label: 'Masculin · ذكر', value: 42, color: '#cc7165' },
    ],

    delegations: [
      { label: 'Tunis Médina · تونس المدينة', value: 184 },
      { label: 'Sfax Ville · صفاقس', value: 156 },
      { label: 'Sousse Riadh · سوسة', value: 131 },
      { label: 'Kairouan Nord · القيروان', value: 98 },
      { label: 'Bizerte Nord · بنزرت', value: 77 },
    ],

    localities: [
      { label: 'El Menzah 6 · المنزه', value: 142 },
      { label: 'Sakiet Ezzit · ساقية الزيت', value: 126 },
      { label: 'Msaken · مساكن', value: 108 },
      { label: 'Haffouz · حفوز', value: 85 },
      { label: 'Mateur · ماطر', value: 63 },
    ],
  };

  // Données d'exemple par gouvernorat
  // À remplacer par les données retournées par le backend.
  private readonly governorateData: Record<string, GovernorateDashboardData> = {
    tunis: {
      kpis: ['42', '12', '486', '21'],
      budgetRemaining: '82 500 DT',
      budgetPercentage: 71,
      overallRepayment: 79,
      recoveryProjects: 38,
      litigationProjects: 9,
      fundingSources: [
        { label: 'BTS / UTSS', value: 52, color: '#24583d' },
        { label: 'Fonds UTSS', value: 25, color: '#528468' },
        { label: 'Apport personnel', value: 13, color: '#cc7165' },
        { label: 'Partenaires', value: 10, color: '#a9b9ad' },
      ],
      interventionAxes: [
        { label: 'Autonomie', value: 68, color: '#528468' },
        { label: 'ESS', value: 52, color: '#8eac99' },
        { label: 'Inclusion', value: 41, color: '#24583d' },
        { label: 'Agriculture', value: 33, color: '#a9b9ad' },
        { label: 'Artisanat', value: 25, color: '#d1dcd4' },
      ],
      genderDistribution: [
        { label: 'Féminin · أنثى', value: 61, color: '#24583d' },
        { label: 'Masculin · ذكر', value: 39, color: '#cc7165' },
      ],
      delegations: [
        { label: 'Tunis Médina', value: 184 },
        { label: 'Bab Bhar', value: 156 },
        { label: 'Le Bardo', value: 131 },
        { label: 'La Marsa', value: 98 },
        { label: 'La Goulette', value: 77 },
      ],
      localities: [
        { label: 'El Menzah', value: 142 },
        { label: 'Centre-ville', value: 126 },
        { label: 'Le Bardo', value: 108 },
        { label: 'La Marsa', value: 85 },
        { label: 'Carthage', value: 63 },
      ],
    },

    sfax: {
      kpis: ['28', '8', '352', '16'],
      budgetRemaining: '57 800 DT',
      budgetPercentage: 65,
      overallRepayment: 76,
      recoveryProjects: 31,
      litigationProjects: 7,
      fundingSources: [
        { label: 'BTS / UTSS', value: 48, color: '#24583d' },
        { label: 'Fonds UTSS', value: 27, color: '#528468' },
        { label: 'Apport personnel', value: 15, color: '#cc7165' },
        { label: 'Partenaires', value: 10, color: '#a9b9ad' },
      ],
      interventionAxes: [
        { label: 'Autonomie', value: 72, color: '#528468' },
        { label: 'ESS', value: 55, color: '#8eac99' },
        { label: 'Inclusion', value: 44, color: '#24583d' },
        { label: 'Agriculture', value: 37, color: '#a9b9ad' },
        { label: 'Artisanat', value: 28, color: '#d1dcd4' },
      ],
      genderDistribution: [
        { label: 'Féminin · أنثى', value: 58, color: '#24583d' },
        { label: 'Masculin · ذكر', value: 42, color: '#cc7165' },
      ],
      delegations: [
        { label: 'Sfax Ville', value: 156 },
        { label: 'Sakiet Ezzit', value: 131 },
        { label: 'Sfax Sud', value: 98 },
        { label: 'Sfax Ouest', value: 77 },
        { label: 'Agareb', value: 63 },
      ],
      localities: [
        { label: 'Sakiet Ezzit', value: 126 },
        { label: 'Sfax Ville', value: 108 },
        { label: 'Agareb', value: 85 },
        { label: 'Thyna', value: 63 },
        { label: 'Jebeniana', value: 52 },
      ],
    },

    sousse: {
      kpis: ['31', '9', '398', '18'],
      budgetRemaining: '64 200 DT',
      budgetPercentage: 68,
      overallRepayment: 73,
      recoveryProjects: 35,
      litigationProjects: 8,
      fundingSources: [
        { label: 'BTS / UTSS', value: 45, color: '#24583d' },
        { label: 'Fonds UTSS', value: 30, color: '#528468' },
        { label: 'Apport personnel', value: 15, color: '#cc7165' },
        { label: 'Partenaires', value: 10, color: '#a9b9ad' },
      ],
      interventionAxes: [
        { label: 'Autonomie', value: 65, color: '#528468' },
        { label: 'ESS', value: 54, color: '#8eac99' },
        { label: 'Inclusion', value: 46, color: '#24583d' },
        { label: 'Agriculture', value: 35, color: '#a9b9ad' },
        { label: 'Artisanat', value: 24, color: '#d1dcd4' },
      ],
      genderDistribution: [
        { label: 'Féminin · أنثى', value: 56, color: '#24583d' },
        { label: 'Masculin · ذكر', value: 44, color: '#cc7165' },
      ],
      delegations: [
        { label: 'Sousse Riadh', value: 131 },
        { label: 'Sousse Médina', value: 108 },
        { label: 'Msaken', value: 92 },
        { label: 'Hammam Sousse', value: 75 },
        { label: 'Enfidha', value: 58 },
      ],
      localities: [
        { label: 'Msaken', value: 118 },
        { label: 'Hammam Sousse', value: 102 },
        { label: 'Sousse', value: 87 },
        { label: 'Enfidha', value: 69 },
        { label: 'Akouda', value: 51 },
      ],
    },

    kairouan: {
      kpis: ['27', '5', '310', '12'],
      budgetRemaining: '48 600 DT',
      budgetPercentage: 59,
      overallRepayment: 81,
      recoveryProjects: 24,
      litigationProjects: 5,
      fundingSources: [
        { label: 'BTS / UTSS', value: 50, color: '#24583d' },
        { label: 'Fonds UTSS', value: 26, color: '#528468' },
        { label: 'Apport personnel', value: 14, color: '#cc7165' },
        { label: 'Partenaires', value: 10, color: '#a9b9ad' },
      ],
      interventionAxes: [
        { label: 'Autonomie', value: 70, color: '#528468' },
        { label: 'ESS', value: 49, color: '#8eac99' },
        { label: 'Inclusion', value: 42, color: '#24583d' },
        { label: 'Agriculture', value: 34, color: '#a9b9ad' },
        { label: 'Artisanat', value: 26, color: '#d1dcd4' },
      ],
      genderDistribution: [
        { label: 'Féminin · أنثى', value: 60, color: '#24583d' },
        { label: 'Masculin · ذكر', value: 40, color: '#cc7165' },
      ],
      delegations: [
        { label: 'Kairouan Nord', value: 98 },
        { label: 'Kairouan Sud', value: 85 },
        { label: 'Haffouz', value: 72 },
        { label: 'Oueslatia', value: 61 },
        { label: 'Chebika', value: 47 },
      ],
      localities: [
        { label: 'Haffouz', value: 85 },
        { label: 'Kairouan Ville', value: 73 },
        { label: 'Oueslatia', value: 64 },
        { label: 'Chebika', value: 52 },
        { label: 'Sbikha', value: 41 },
      ],
    },
  };

  

  readonly currentData = computed<GovernorateDashboardData>(() => {
    if (!this.isGovernorateMode) {
      return this.globalData;
    }

    return (
      this.governorateData[this.selectedGovernorate()] ??
      this.governorateData['sfax']
    );
  });

  // KPI
  readonly kpis = computed(() => {
    const values = this.currentData().kpis;

    return [
      {
        title: 'Échéances à venir',
        arabicLabel: 'الدفعات القادمة',
        value: values[0],
        subtitle: 'Dans les 30 prochains jours',
        trend: '+12 ce mois',
        icon: '◷',
        variant: 'primary' as const,
      },
      {
        title: 'Échéances non honorées',
        arabicLabel: 'دفعات غير مسددة',
        value: values[1],
        subtitle: 'Montant : 18 450 DT',
        trend: '−6 vs août',
        icon: '⚠',
        variant: 'danger' as const,
      },
      {
        title: 'Traites réglées',
        arabicLabel: 'الأقساط المسددة',
        value: values[2],
        subtitle: 'Depuis janvier 2026',
        trend: '+8,4%',
        icon: '✓',
        variant: 'success' as const,
      },
      {
        title: 'Traites non réglées',
        arabicLabel: 'الأقساط غير المسددة',
        value: values[3],
        subtitle: 'À traiter en priorité',
        trend: '+3 cette sem.',
        icon: '◉',
        variant: 'default' as const,
      },
    ];
  });

  // Graphiques : les données dépendent du mode et du gouvernorat
  readonly fundingSources = computed(() => this.currentData().fundingSources);
  readonly interventionAxes = computed(() => this.currentData().interventionAxes);
  readonly genderDistribution = computed(() => this.currentData().genderDistribution);
  readonly delegations = computed(() => this.currentData().delegations);
  readonly localities = computed(() => this.currentData().localities);

  // Campagnes de financement
  readonly campaigns = [
    { name: 'Campagne 2026-A', amount: '184 500 DT', dossiers: 86, rate: 82 },
    { name: 'Campagne 2025-B', amount: '141 200 DT', dossiers: 71, rate: 74 },
    { name: 'Campagne 2025-A', amount: '96 800 DT', dossiers: 49, rate: 68 },
  ];

  // Indicateurs financiers
  readonly budgetRemaining = computed(
    () => this.currentData().budgetRemaining,
  );

  readonly budgetPercentage = computed(
    () => this.currentData().budgetPercentage,
  );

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

  readonly overallRepayment = computed(
    () => this.currentData().overallRepayment,
  );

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
    console.log('Ouverture du planning complet');
  }

  sendPaymentReminders(): void {
    console.log('Envoi des rappels de paiement');
  }

  // Indicateurs de recouvrement et contentieux
  readonly recoveryProjects = computed(
    () => this.currentData().recoveryProjects,
  );

  readonly litigationProjects = computed(
    () => this.currentData().litigationProjects,
  );

  readonly recoverySubtitle = '41 dossiers régularisés ce trimestre';
  readonly litigationSubtitle = '9 audiences prévues dans les 30 jours';
}