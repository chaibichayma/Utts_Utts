
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-auth-header',
  standalone: true,
  templateUrl: './auth-header.html',
  styleUrl: './auth-header.css',
})
export class AuthHeader {
  readonly logo = input('/assets/logo_application.jpeg');
  readonly organization = input('Union Tunisienne de Solidarité Sociale');
  readonly title = input.required<string>();
  readonly description = input.required<string>();
}
