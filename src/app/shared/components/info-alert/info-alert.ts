
import { Component, input } from '@angular/core';
import { LucideTriangleAlert } from '@lucide/angular';

@Component({
  selector: 'app-info-alert',
  standalone: true,
  imports: [LucideTriangleAlert],
  templateUrl: './info-alert.html',
  styleUrl: './info-alert.css',
})
export class InfoAlert {
  readonly title = input.required<string>();
  readonly message = input.required<string>();

  readonly type = input<'warning' | 'success' | 'error' | 'info'>('warning');
  readonly showIcon = input(true);
}
