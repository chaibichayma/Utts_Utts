import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.css'
})
export class StatCard {
  @Input() label = '';
  @Input() value: number | string = 0;
  @Input() percentage: number | string = 0;
  @Input() total: number | string = 0;
}