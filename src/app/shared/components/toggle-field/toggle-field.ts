import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-toggle-field',
  standalone: true,
  templateUrl: './toggle-field.html',
  styleUrl: './toggle-field.css',
})
export class ToggleField {
  readonly label = input.required<string>();
  readonly checked = input(false);
  readonly disabled = input(false);

  readonly checkedChange = output<boolean>();

  onChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.checkedChange.emit(target.checked);
  }
}