import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-textarea-field',
  standalone: true,
  templateUrl: './textarea-field.html',
  styleUrl: './textarea-field.css',
})
export class TextareaField {
  readonly label = input.required<string>();
  readonly value = input('');
  readonly placeholder = input('');
  readonly required = input(false);
  readonly readonly = input(false);
  readonly rows = input(4);
  readonly direction = input<'ltr' | 'rtl'>('ltr');

  readonly valueChange = output<string>();

  onChange(event: Event): void {
    const target = event.target as HTMLTextAreaElement;
    this.valueChange.emit(target.value);
  }
}