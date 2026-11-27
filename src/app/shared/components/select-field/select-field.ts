
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-select-field',
  standalone: true,
  templateUrl: './select-field.html',
  styleUrl: './select-field.css',
})
export class SelectField {
  readonly label = input.required<string>();
  readonly value = input('');
  readonly placeholder = input('Sélectionner');
  readonly options = input<string[]>([]);
  readonly required = input(false);
  readonly disabled = input(false);
  readonly fullWidth = input(false);

  readonly valueChange = output<string>();

  onChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.valueChange.emit(target.value);
  }
}
