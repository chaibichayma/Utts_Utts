import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-form-checkbox',
  standalone: true,
  templateUrl: './form-checkbox.html',
  styleUrl: './form-checkbox.css',
})
export class FormCheckbox {
  label = input.required<string>();
  description = input<string>('');

  checked = input<boolean>(false);
  disabled = input<boolean>(false);
  required = input<boolean>(false);

  checkedChange = output<boolean>();

  onChange(event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    this.checkedChange.emit(checkbox.checked);
  }
}