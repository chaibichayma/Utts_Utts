
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-summary-header',
  standalone: true,
  templateUrl: './summary-header.html',
  styleUrl: './summary-header.css',
})
export class SummaryHeader {
  readonly title = input.required<string>();
  readonly description = input('');
}
