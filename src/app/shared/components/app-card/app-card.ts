import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  templateUrl: './app-card.html',
  styleUrl: './app-card.css',
})
export class AppCard {
  readonly title = input('');
  readonly subtitle = input('');
}
