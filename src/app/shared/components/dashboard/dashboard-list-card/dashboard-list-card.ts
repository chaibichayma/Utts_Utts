
import { Component, input, output } from '@angular/core';




export interface DashboardListItem {
  id: number;

  // Informations générales
  title?: string;
  subtitle?: string;
  value?: string;

  // Visites
  date?: string;
  campaign?: string;
  governorate?: string;
  team?: string;

  // Paiements
  name?: string;
  reference?: string;
  initials?: string;

  status?: string;
  statusType?: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
}



@Component({
  selector: 'app-dashboard-list-card',
  standalone: true,
  templateUrl: './dashboard-list-card.html',
  styleUrl: './dashboard-list-card.css',
})
export class DashboardListCard {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly items = input.required<DashboardListItem[]>();
  readonly actionLabel = input('');
  readonly emptyMessage = input('Aucun élément disponible');
  readonly maxItems = input(0);

  readonly itemAction = output<DashboardListItem>();
  readonly action = output<void>();

  get displayedItems(): DashboardListItem[] {
    const limit = this.maxItems();

    return limit > 0
      ? this.items().slice(0, limit)
      : this.items();
  }

  onItemClick(item: DashboardListItem): void {
    this.itemAction.emit(item);
  }

  onActionClick(): void {
    this.action.emit();
  }
}
