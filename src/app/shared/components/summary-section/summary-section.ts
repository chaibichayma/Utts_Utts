
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-summary-section',
  standalone: true,
  templateUrl: './summary-section.html',
  styleUrl: './summary-section.css',
})
export class SummarySection {
  readonly title = input.required<string>();
  readonly columns = input<2 | 3>(3);

  readonly edit = output<void>();
}
