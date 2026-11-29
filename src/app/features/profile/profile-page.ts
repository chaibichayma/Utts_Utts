
import { Component, signal } from '@angular/core';

import { PageHeader } from '../../shared/components/page-header/page-header';
import { FormSection } from '../../shared/components/form-section/form-section';
import { FormField } from '../../shared/components/form-field/form-field';
import { ReadonlyField } from '../../shared/components/readonly-field/readonly-field';
import { ToggleField } from '../../shared/components/toggle-field/toggle-field';
import { AppButton } from '../../shared/components/app-button/app-button';
import { InfoNote } from '../../shared/components/info-note/info-note';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [
    PageHeader,
    FormSection,
    FormField,
    ReadonlyField,
    ToggleField,
    AppButton,
    InfoNote,
  ],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.css',
})
export class ProfilePage {

  // Informations du compte
  readonly lastName = signal('Ben foulen');
  readonly firstName = signal('Foulen');
  readonly email = signal('foulen.benfoulen@utss.org.tn');

  readonly role = 'Administrateur';
  readonly governorate = 'Tunis';

  // Notifications
  readonly emailNotifications = signal(true);
  readonly smsNotifications = signal(false);

  // Mot de passe
  readonly currentPassword = signal('');
  readonly newPassword = signal('');
  readonly confirmPassword = signal('');

  readonly feedback = signal('');
  readonly feedbackType = signal<'success' | 'error'>('success');

  updateLastName(value: string): void {
    this.lastName.set(value);
  }

  updateFirstName(value: string): void {
    this.firstName.set(value);
  }

  updateEmail(value: string): void {
    this.email.set(value);
  }

  updateCurrentPassword(value: string): void {
    this.currentPassword.set(value);
  }

  updateNewPassword(value: string): void {
    this.newPassword.set(value);
  }

  updateConfirmPassword(value: string): void {
    this.confirmPassword.set(value);
  }

  saveAccount(): void {
    this.feedback.set('Les informations du compte sont prêtes à être enregistrées.');
    this.feedbackType.set('success');
  }

  savePreferences(): void {
    this.feedback.set('Les préférences de notification sont prêtes à être enregistrées.');
    this.feedbackType.set('success');
  }

  changePassword(): void {
    if (!this.currentPassword() || !this.newPassword() || !this.confirmPassword()) {
      this.feedback.set('Veuillez remplir tous les champs du mot de passe.');
      this.feedbackType.set('error');
      return;
    }

    if (this.newPassword() !== this.confirmPassword()) {
      this.feedback.set('Les deux nouveaux mots de passe ne correspondent pas.');
      this.feedbackType.set('error');
      return;
    }

    if (this.newPassword().length < 12) {
      this.feedback.set('Le nouveau mot de passe doit contenir au moins 12 caractères.');
      this.feedbackType.set('error');
      return;
    }

    this.feedback.set('Les informations sont validées. Connectez cette action au service d’authentification pour modifier réellement le mot de passe.');
    this.feedbackType.set('success');
  }
}
