
import { Component, computed, input, output, signal } from '@angular/core';

import { TableColumn } from '../../../core/models/financing.model';
import { StatusBadge } from '../status-badge/status-badge';
import { RepaymentProgress } from '../repayment-progress/repayment-progress';
import { AppButton } from '../app-button/app-button';

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [
    StatusBadge,
    RepaymentProgress,
    AppButton,
  ],
  templateUrl: './data-table.html',
  styleUrl: './data-table.css',
})
export class DataTable {

  // DATA
  readonly columns = input.required<TableColumn[]>();
  readonly rows = input.required<object[]>();
  readonly emptyMessage = input('Aucune donnée disponible');

  // INTERACTION
  readonly rowClickable = input(false);
  readonly rowAction = output<object>();
  readonly showActions = input(true);

  // SORT
  readonly enableSorting = input(true);
  readonly sortKey = input('');
  readonly sortDirection = input<'asc' | 'desc'>('asc');

  readonly documentAction = output<{
  row: object;
  action: 'view' | 'delete';
}>();

onDocumentAction(
  row: object,
  action: 'view' | 'delete'
): void {
  this.documentAction.emit({ row, action });
}

  readonly sortChange = output<{
    key: string;
    direction: 'asc' | 'desc';
  }>();
  // LIGNE SÉLECTIONNÉE
readonly selectedRow = signal<object | null>(null);




emitDocumentAction(
  row: object,
  action: 'view' | 'delete'
): void {
  this.documentAction.emit({ row, action });
}

isSelected(row: object): boolean {
  return this.selectedRow() === row;
}
  // SORTED ROWS
  readonly sortedRows = computed(() => {
    const rows = [...this.rows()];
    const key = this.sortKey();

    if (!this.enableSorting() || !key) {
      return rows;
    }

    

    const direction = this.sortDirection() === 'asc' ? 1 : -1;

    return rows.sort((a, b) => {
      const valueA = this.getValue(a, key);
      const valueB = this.getValue(b, key);

      if (
        typeof valueA === 'number' &&
        typeof valueB === 'number'
      ) {
        return (valueA - valueB) * direction;
      }

      return String(valueA ?? '').localeCompare(
        String(valueB ?? ''),
        'fr',
        {
          numeric: true,
          sensitivity: 'base',
        }
      ) * direction;
    });
  });

  // GET VALUE
  getValue(row: object, key: string): unknown {
    return (row as Record<string, unknown>)[key];
  }

  // GET TEXT
  getText(row: object, key: string): string {
    return String(this.getValue(row, key) ?? '');
  }

  // FORMAT AMOUNT
  getAmount(row: object, key: string): string {
    const amount = Number(this.getValue(row, key) ?? 0);

    return new Intl.NumberFormat('fr-FR', {
      maximumFractionDigits: 0,
    }).format(amount) + ' DT';
  }

  // SORT
  sortBy(key: string): void {
    if (!this.enableSorting()) {
      return;
    }

    if (this.sortKey() === key) {
      this.sortChange.emit({
        key,
        direction: this.sortDirection() === 'asc' ? 'desc' : 'asc',
      });
    } else {
      this.sortChange.emit({
        key,
        direction: 'asc',
      });
    }
  }

  // ROW CLICK
  onRowClick(row: object): void {
  if (this.rowClickable()) {
    this.selectedRow.set(row);
    this.rowAction.emit(row);
  }
}

  // TRACK
  trackRow(index: number, row: object): unknown {
    return (
      this.getValue(row, 'id') ??
      this.getValue(row, 'cin') ??
      index
    );
  }
}
