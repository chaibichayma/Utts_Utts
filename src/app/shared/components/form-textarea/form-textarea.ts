import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-form-textarea',
  standalone: true,
  templateUrl: './form-textarea.html',
  styleUrl: './form-textarea.css',
})
export class FormTextarea {
  label = input.required<string>();
  value = input<string>('');
  placeholder = input<string>('Saisir votre texte...');
  rows = input<number>(4);

  required = input<boolean>(false);
  disabled = input<boolean>(false);
  readonly = input<boolean>(false);

  hint = input<string>('');
  error = input<string>('');
  maxLength = input<number | null>(null);

  direction = input<'ltr' | 'rtl'>('ltr');

  valueChange = output<string>();

  onInput(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    this.valueChange.emit(textarea.value);
  }
}