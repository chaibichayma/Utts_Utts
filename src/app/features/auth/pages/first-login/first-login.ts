
import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { FormField } from '../../../../shared/components/form-field/form-field';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { FormSection } from '../../../../shared/components/form-section/form-section';
import { AuthHeader } from '../../components/auth-header/auth-header';

@Component({
  selector: 'app-first-login',
  standalone: true,
  imports: [FormField, AppButton, RouterLink, FormSection, AuthHeader],
  templateUrl: './first-login.html',
  styleUrl: './first-login.css',
})
export class FirstLogin {
  readonly temporaryPassword = signal('');
  readonly newPassword = signal('');
  readonly confirmation = signal('');
  readonly error = signal('');

  constructor(private readonly router: Router) {}

  updateTemporary(value: string): void {
    this.temporaryPassword.set(value);
  }

  updatePassword(value: string): void {
    this.newPassword.set(value);
    this.error.set('');
  }

  updateConfirmation(value: string): void {
    this.confirmation.set(value);
    this.error.set('');
  }

  save(): void {
    if (!this.temporaryPassword() || !this.newPassword() || !this.confirmation()) {
      this.error.set('Veuillez remplir tous les champs.');
      return;
    }

    if (this.newPassword() !== this.confirmation()) {
      this.error.set('Les deux nouveaux mots de passe ne correspondent pas.');
      return;
    }

    if (this.newPassword().length < 12) {
      this.error.set('Le nouveau mot de passe doit contenir au moins 12 caractères.');
      return;
    }

    // Valider le mot de passe temporaire et enregistrer le nouveau
    // via le backend avant de rediriger.
    this.router.navigate(['/auth/password-changed']);
  }
}
