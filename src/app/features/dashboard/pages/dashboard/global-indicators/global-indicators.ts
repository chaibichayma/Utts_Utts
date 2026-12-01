import { Component, signal } from '@angular/core';
import { PageHeader } from '../../../../../shared/components/page-header/page-header';
import { SummaryHeader } from '../../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../../shared/components/select-field/select-field';
import { StatCard } from '../../../../../shared/components/stat-card/stat-card';
import { InfoAlert } from '../../../../../shared/components/info-alert/info-alert';
import { InfoNote } from '../../../../../shared/components/info-note/info-note';
import { BarChart, BarChartItem } from '../../../../../shared/components/dashboard/bar-chart/bar-chart';
import { AppCard } from '../../../../../shared/components/app-card/app-card';
import { ChartCard } from '../../../../../shared/components/dashboard/chart-card/chart-card';
import { RepaymentProgress } from '../../../../../shared/components/repayment-progress/repayment-progress';
import { CampaignChartItem, CampaignGroupedChart } from '../../../../../shared/components/campaign-grouped-chart/campaign-grouped-chart';
import { StatusBadge } from '../../../../../shared/components/status-badge/status-badge';



// Ajouter également les imports de InfoAlert et InfoNote
// selon leurs chemins et leurs noms dans ton projet.

interface StatItem {
  label: string;
  value: number | string;
  percentage?: number | string;
  total?: number | string;
}

@Component({
  selector: 'app-global-indicators',
  standalone: true,
  imports: [
    PageHeader,
    SummaryHeader,
    SelectField,
    StatCard,
    InfoAlert,
    InfoNote,
     AppCard,
     StatusBadge,
  ChartCard,
  BarChart,
  RepaymentProgress,
  CampaignGroupedChart,
  ],
  templateUrl: './global-indicators.html',
  styleUrl: './global-indicators.css'
})
export class GlobalIndicators {

  selectedPeriod = signal('Période : Cumul au 01/11/2026');
  selectedScope = signal('Périmètre : 4 gouvernorats de démonstration');

  periodOptions = [
    'Période : Cumul au 01/11/2026',
    'Période : Octobre 2026',
    'Période : Septembre 2026'
  ];

  scopeOptions = [
    'Périmètre : 4 gouvernorats de démonstration',
    'Périmètre : Tous les gouvernorats',
    'Périmètre : Sfax',
    'Périmètre : Sousse',
    'Périmètre : Monastir',
    'Périmètre : Tunis'
  ];

  totalDossiers = 1200;

  statusIndicators: StatItem[] = [
    { label: 'Saisi', value: 120, percentage: 10.0, total: 1200 },
    { label: 'En étude', value: 180, percentage: 15.0, total: 1200 },
    { label: 'Retourné', value: 45, percentage: 3.8, total: 1200 },
    { label: 'En attente', value: 75, percentage: 6.3, total: 1200 },
    { label: 'Accordé', value: 240, percentage: 20.0, total: 1200 },
    { label: 'Refusé', value: 60, percentage: 5.0, total: 1200 },
    { label: 'Suivi', value: 180, percentage: 15.0, total: 1200 },
    { label: 'Recouvrement', value: 60, percentage: 5.0, total: 1200 },
    { label: 'Clôturé', value: 240, percentage: 20.0, total: 1200 }
  ];

  financialIndicators: StatItem[] = [
    { label: 'Montants demandés', value: '1 200 000 DT' },
    { label: 'Montants approuvés', value: '960 000 DT' },
    { label: 'Montants remboursés', value: '360 000 DT' },
    { label: 'Taux de recouvrement', value: '75 %' }
  ];

  // RÉPARTITION DES DOSSIERS PAR STATUT

readonly maxStatusValue = 240;

statusDistribution = [
  { label: 'Saisi', value: 120, color: '#285642' },
  { label: 'En étude', value: 180, color: '#285642' },
  { label: 'Retourné', value: 45, color: '#285642' },
  { label: 'En attente', value: 75, color: '#285642' },
  { label: 'Accordé', value: 240, color: '#285642' },
  { label: 'Refusé', value: 60, color: '#285642' },
  { label: 'Suivi', value: 180, color: '#285642' },
  { label: 'Recouvrement', value: 60, color: '#285642' },
  { label: 'Clôturé', value: 240, color: '#285642' }
];

// MONTANTS PAR CAMPAGNE

campaignAmounts: BarChartItem[] = [
  { label: 'ESS 2026-A · Demandés', value: 500, color: '#a9b9b1' },
  { label: 'ESS 2026-A · Approuvés', value: 400, color: '#285642' },
  { label: 'ESS 2026-A · Remboursés', value: 150, color: '#88a995' },

  { label: 'Jeunes 2025-B · Demandés', value: 400, color: '#a9b9b1' },
  { label: 'Jeunes 2025-B · Approuvés', value: 320, color: '#285642' },
  { label: 'Jeunes 2025-B · Remboursés', value: 120, color: '#88a995' },

  { label: 'Artisanat 2025-A · Demandés', value: 300, color: '#a9b9b1' },
  { label: 'Artisanat 2025-A · Approuvés', value: 240, color: '#285642' },
  { label: 'Artisanat 2025-A · Remboursés', value: 90, color: '#88a995' }
];

campaigns: CampaignChartItem[] = [
  {
    label: 'ESS 2026-A',
    requested: 500,
    approved: 400,
    reimbursed: 150
  },
  {
    label: 'Jeunes 2025-B',
    requested: 400,
    approved: 320,
    reimbursed: 120
  },
  {
    label: 'Artisanat 2025-A',
    requested: 300,
    approved: 240,
    reimbursed: 90
  }
];

campaignMaxValue = 550;

// RÉCAPITULATIF FINANCIER

financialSummary = [
  { label: 'Demandés', value: '1 200 000 DT' },
  { label: 'Approuvés', value: '960 000 DT' },
  { label: 'Remboursés', value: '360 000 DT' }
];

  onPeriodChange(value: string): void {
    this.selectedPeriod.set(value);
  }

  onScopeChange(value: string): void {
    this.selectedScope.set(value);
  }
}