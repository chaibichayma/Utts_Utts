
import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { FormField } from '../../../../shared/components/form-field/form-field';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { AuthHeader } from '../../components/auth-header/auth-header';
import { AuthLink } from '../../components/auth-link/auth-link';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormField, AppButton, RouterLink, AuthHeader, AuthLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPassword {
  readonly email = signal('');
  readonly error = signal('');

  constructor(private readonly router: Router) {}

  updateEmail(value: string): void {
    this.email.set(value);
    this.error.set('');
  }

  sendLink(): void {
    if (!this.email().trim()) {
      this.error.set('Veuillez saisir votre adresse email.');
      return;
    }

    // Ici, appeler le backend pour demander le lien de réinitialisation.
    this.router.navigate(['/auth/email-sent']);
  }
}
