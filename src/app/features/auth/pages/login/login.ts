
import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { FormField } from '../../../../shared/components/form-field/form-field';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { AuthHeader } from '../../components/auth-header/auth-header';
import { AuthLink } from '../../components/auth-link/auth-link';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormField,
    AppButton,
    RouterLink,
    AuthHeader,
    AuthLink
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  readonly identifier = signal('');
  readonly password = signal('');
  readonly errorMessage = signal('');
  

  // Identifiants de démonstration
  private readonly demoEmail = 'sami@gmail.com';
  private readonly demoPassword = 'Oliveolive12345';

  constructor(
    private readonly router: Router
  ) {}

  updateIdentifier(value: string): void {
    this.identifier.set(value);
    this.errorMessage.set('');
  }

  updatePassword(value: string): void {
    this.password.set(value);
    this.errorMessage.set('');
  }

  login(): void {
    const email = this.identifier().trim().toLowerCase();
    const password = this.password();

    // Vérification des champs
    if (!email || !password) {
      this.errorMessage.set(
        'Veuillez saisir votre email et votre mot de passe.'
      );
      return;
    }

    // Vérification des identifiants
    if (
      email === this.demoEmail &&
      password === this.demoPassword
    ) {
      this.errorMessage.set('');

      // Redirection vers le Dashboard
      this.router.navigate(['/dashboard']);
    } else {
      this.errorMessage.set(
        'Email ou mot de passe incorrect. Veuillez réessayer.'
      );
    }
  }

  goToForgotPassword(): void {
    this.router.navigate(['/auth/forgot-password']);
  }
}
