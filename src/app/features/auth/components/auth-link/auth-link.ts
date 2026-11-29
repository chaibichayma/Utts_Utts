
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-auth-link',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './auth-link.html',
  styleUrl: './auth-link.css',
})
export class AuthLink {
  readonly label = input.required<string>();
  readonly route = input.required<string>();
  readonly align = input<'left' | 'center' | 'right'>('right');
}
