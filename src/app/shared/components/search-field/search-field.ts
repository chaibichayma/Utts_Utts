
import { Component, input, output } from '@angular/core';
import { LucideSearch } from '@lucide/angular';
import { AppButton } from '../app-button/app-button';

@Component({
  selector: 'app-search-field',
  standalone: true,
  imports: [LucideSearch, AppButton],
  templateUrl: './search-field.html',
  styleUrl: './search-field.css',
})
export class SearchField {
  readonly label = input.required<string>();
  readonly value = input('');
  readonly placeholder = input('Saisir un numéro');
  readonly buttonLabel = input('Rechercher');

  readonly valueChange = output<string>();
  readonly search = output<string>();

  onInput(event: Event): void {
    this.valueChange.emit(
      (event.target as HTMLInputElement).value
    );
  }

  onSearch(): void {
    this.search.emit(this.value().trim());
  }
}
