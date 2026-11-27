
import { Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-data-table-pagination',
  standalone: true,
  templateUrl: './data-table-pagination.html',
  styleUrl: './data-table-pagination.css',
})
export class DataTablePagination {
  readonly totalItems = input(0);
  readonly pageSize = input(8);
  readonly currentPage = input(1);

  readonly pageChange = output<number>();

  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.totalItems() / this.pageSize()))
  );

  readonly startItem = computed(() =>
    this.totalItems() === 0
      ? 0
      : (this.currentPage() - 1) * this.pageSize() + 1
  );

  readonly endItem = computed(() =>
    Math.min(
      this.currentPage() * this.pageSize(),
      this.totalItems()
    )
  );

  previous(): void {
    if (this.currentPage() > 1) {
      this.pageChange.emit(this.currentPage() - 1);
    }
  }

  next(): void {
    if (this.currentPage() < this.totalPages()) {
      this.pageChange.emit(this.currentPage() + 1);
    }
  }
}
