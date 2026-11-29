
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  templateUrl: './section-heading.html',
  styleUrl: './section-heading.css',
})
export class SectionHeading {
  readonly title = input.required<string>();
  readonly description = input('');
  readonly arabicLabel = input('');
  readonly icon = input('▥');
}
