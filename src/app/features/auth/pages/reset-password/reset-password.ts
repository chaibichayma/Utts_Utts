
import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { FormField } from '../../../../shared/components/form-field/form-field';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { InfoNote } from '../../../../shared/components/info-note/info-note';
import { FormSection } from '../../../../shared/components/form-section/form-section';
import { AuthHeader } from '../../components/auth-header/auth-header';
import { AuthLink } from '../../components/auth-link/auth-link';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [FormField, AppButton, RouterLink, InfoNote, FormSection, AuthHeader, AuthLink],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css',
})
export class ResetPassword {
  readonly password = signal('');
  readonly confirmation = signal('');
  readonly error = signal('');

  constructor(private readonly router: Router) {}

  updatePassword(value: string): void {
    this.password.set(value);
    this.error.set('');
  }

  updateConfirmation(value: string): void {
    this.confirmation.set(value);
    this.error.set('');
  }

  save(): void {
    if (!this.password() || !this.confirmation()) {
      this.error.set('Veuillez remplir tous les champs.');
      return;
    }

    if (this.password() !== this.confirmation()) {
      this.error.set('Les deux mots de passe ne correspondent pas.');
      return;
    }

    if (this.password().length < 12) {
      this.error.set('Le mot de passe doit contenir au moins 12 caractères.');
      return;
    }

    // Envoyer le nouveau mot de passe et le jeton sécurisé au backend.
    this.router.navigate(['/auth/password-changed']);
  }
}
