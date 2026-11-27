import { Component, input } from '@angular/core';

@Component({
  selector: 'app-summary-field',
  standalone: true,
  templateUrl: './summary-field.html',
  styleUrl: './summary-field.css',
})
export class SummaryField {
  readonly label = input.required<string>();
  readonly value = input<string | number>('—');
  readonly direction = input<'ltr' | 'rtl'>('ltr');
}