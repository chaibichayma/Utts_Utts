
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-choice-card',
  standalone: true,
  templateUrl: './choice-card.html',
  styleUrl: './choice-card.css',
})
export class ChoiceCard {
  readonly title = input.required<string>();
  readonly description = input('');
  readonly badge = input('');
  readonly value = input.required<string>();
  readonly selectedValue = input('');
  readonly selectedChange = output<string>();

  select(): void {
    this.selectedChange.emit(this.value());
  }
}
