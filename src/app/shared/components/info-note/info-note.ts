import { Component, input } from '@angular/core';

@Component({
  selector: 'app-info-note',
  standalone: true,
  templateUrl: './info-note.html',
  styleUrl: './info-note.css',
})
export class InfoNote {
  readonly message = input.required<string>();
}