
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-form-field',
  standalone: true,
  templateUrl: './form-field.html',
  styleUrl: './form-field.css',
})
export class FormField {
  readonly label = input.required<string>();
  readonly value = input('');
  readonly type = input<'text' | 'number' | 'date' | 'email' | 'tel' | 'select'>('text');
  readonly placeholder = input('');
  readonly options = input<string[]>([]);
  readonly required = input(false);
  readonly readonly = input(false);
  readonly direction = input<'ltr' | 'rtl'>('ltr');

  readonly valueChange = output<string>();

  onChange(event: Event): void {
    const target = event.target as HTMLInputElement | HTMLSelectElement;
    this.valueChange.emit(target.value);
  }
}
