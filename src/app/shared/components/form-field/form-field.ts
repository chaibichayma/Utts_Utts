
import { Component, input, output, signal } from '@angular/core';

import {
  LucideDynamicIcon,
  provideLucideIcons,
  LucideEye,
  LucideEyeOff,
} from '@lucide/angular';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [LucideDynamicIcon],
  providers: [
    provideLucideIcons(
      LucideEye,
      LucideEyeOff
    ),
  ],
  templateUrl: './form-field.html',
  styleUrl: './form-field.css',
})
export class FormField {
  readonly label = input.required<string>();
  readonly value = input('');

  readonly type = input<
    'text' | 'number' | 'date' | 'email' | 'tel' | 'select' | 'password'
  >('text');

  readonly placeholder = input('');
  readonly options = input<string[]>([]);
  readonly required = input(false);
  readonly readonly = input(false);
  readonly direction = input<'ltr' | 'rtl'>('ltr');

  readonly valueChange = output<string>();

  readonly passwordVisible = signal(false);
  readonly modified = input(false);
  

  onChange(event: Event): void {
    const target = event.target as HTMLInputElement | HTMLSelectElement;
    this.valueChange.emit(target.value);
  }

  togglePasswordVisibility(): void {
    this.passwordVisible.update(value => !value);
  }
}
