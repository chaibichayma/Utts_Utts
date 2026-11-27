
import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-metric-progress-card',
  standalone: true,
  templateUrl: './metric-progress-card.html',
  styleUrl: './metric-progress-card.css',
})
export class MetricProgressCard {
  readonly title = input.required<string>();
  readonly value = input.required<string>();
  readonly description = input('');
  readonly percentage = input(0);
  readonly target = input('');
  readonly progressLabel = input('Progression');
  readonly color = input('#285c40');
  readonly arabicLabel = input('');

  readonly safePercentage = computed(() =>
    Math.min(100, Math.max(0, this.percentage()))
  );
}
