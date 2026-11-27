
import { Component, input } from '@angular/core';
import { LucideLock } from '@lucide/angular';

@Component({
  selector: 'app-readonly-field',
  standalone: true,
  imports: [LucideLock],
  templateUrl: './readonly-field.html',
  styleUrl: './readonly-field.css',
})
export class ReadonlyField {
  readonly label = input.required<string>();
  readonly value = input<string>('');

  readonly hint = input('Lecture seule');
  readonly placeholder = input('');

  readonly direction = input<'ltr' | 'rtl'>('ltr');
  readonly type = input<'text' | 'email' | 'tel' | 'number'>('text');

  readonly showLock = input(true);
  readonly fullWidth = input(false);

  readonly size = input<'sm' | 'lg'>('sm');
}
