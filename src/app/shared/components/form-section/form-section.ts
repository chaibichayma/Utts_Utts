
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-form-section',
  standalone: true,
  templateUrl: './form-section.html',
  styleUrl: './form-section.css',
})
export class FormSection {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly columns = input<1 | 2 | 3 | 4 | 6>(2);
  readonly variant = input<'card' | 'plain'>('card');
}
