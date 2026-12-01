import { Component, input, computed } from '@angular/core';
import { InfoNote } from '../info-note/info-note';

export interface CampaignChartItem {
  label: string;
  requested: number;
  approved: number;
  reimbursed: number;
}

@Component({
  selector: 'app-campaign-grouped-chart',
  standalone: true,
  imports: [InfoNote],
  templateUrl: './campaign-grouped-chart.html',
  styleUrl: './campaign-grouped-chart.css'
})
export class CampaignGroupedChart {

  // CAMPAIGNS
  readonly campaigns = input.required<CampaignChartItem[]>();

  readonly maxValue = input<number>(550);

  // COLORS
  readonly requestedColor = input('#a9b9b1');
  readonly approvedColor = input('#285642');
  readonly reimbursedColor = input('#88a995');

  // FINANCIAL SUMMARY
  readonly requestedTotal = input('1 200 000 DT');
  readonly approvedTotal = input('960 000 DT');
  readonly reimbursedTotal = input('360 000 DT');

  // INFORMATION NOTE
  readonly infoMessage = input(
    "Les trois campagnes couvrent l'intégralité du jeu de démonstration. Montants exigibles : 480 000 DT."
  );

  // CALCULATE MAXIMUM
  readonly calculatedMax = computed(() => {
    const maximum = Math.max(
      0,
      ...this.campaigns().flatMap(campaign => [
        campaign.requested,
        campaign.approved,
        campaign.reimbursed
      ])
    );

    return Math.max(this.maxValue(), maximum, 1);
  });

  // BAR HEIGHT
  getBarHeight(value: number): number {
    return Math.max(
      0,
      (value / this.calculatedMax()) * 100
    );
  }
}