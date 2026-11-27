
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-dashboard-campaign-row',
  standalone: true,
  templateUrl: './dashboard-campaign-row.html',
  styleUrl: './dashboard-campaign-row.css',
})
export class DashboardCampaignRow {
  readonly name = input.required<string>();
  readonly amount = input.required<string>();
  readonly dossiers = input.required<number>();
  readonly rate = input.required<number>();
}
