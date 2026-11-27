import { Component, input } from '@angular/core';
import { LucideCircleX } from '@lucide/angular';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [LucideCircleX],
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.css',
})
export class EmptyState {
  readonly title = input('Aucun résultat');
  readonly description = input('');
  readonly compact = input(false);
}