
import { Component, input, computed } from '@angular/core';

@Component({
  selector: 'app-progress-summary',
  standalone: true,
  templateUrl: './progress-summary.html',
  styleUrl: './progress-summary.css',
})
export class ProgressSummary {
  readonly label = input('Progression');
  readonly percentage = input(0);
  readonly color = input('#285642');

  readonly safePercentage = computed(() =>
    Math.min(100, Math.max(0, this.percentage()))
  );
}
