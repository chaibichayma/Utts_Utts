
import { Component, computed, signal } from '@angular/core';

import { TableColumn } from '../../../../core/models/financing.model';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { FormSection } from '../../../../shared/components/form-section/form-section';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { ToggleField } from '../../../../shared/components/toggle-field/toggle-field';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface UserRecord {
  id: number;
  login: string;
  fullName: string;
  profile: string;
  governorate: string;
  status: string;
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    AppButton,
    DataTable,
    FormSection,
  FormField,
  SelectField,
  ToggleField,
  ConfirmationDialog,
  ],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {
  readonly profiles = [
    'Administrateur central niveau 1',
    'Administrateur régional niveau 1',
    'Administrateur régional niveau 2',
    'Administrateur régional niveau 3',
    'Agent de terrain',
    'Consultation',
  ];

  readonly governorates = [
    'Tunis',
    'Sfax',
    'Sousse',
    'Bizerte',
    'Monastir',
    'Kairouan',
    'Nabeul',
    'Gabès',
  ];

  readonly login = signal('a.mansour');
  readonly temporaryPassword = signal('UTSS-7K4P-92M');
  readonly selectedProfile = signal('Administrateur régional niveau 2');
  readonly lastName = signal('Mansour');
  readonly firstName = signal('Amine');
  readonly email = signal('amine.mansour@utss.tn');
  readonly phone = signal('+216 98 555 120');
  readonly selectedGovernorate = signal('Tunis');
  readonly isActive = signal(true);

  readonly feedback = signal('');
  readonly isError = signal(false);

  readonly users = signal<UserRecord[]>([
    {
      id: 1,
      login: 'h.zribi',
      fullName: 'Hatem Zribi',
      profile: 'Administrateur central niveau 1',
      governorate: '—',
      status: 'Actif',
    },
    {
      id: 2,
      login: 'm.benamor',
      fullName: 'Meriem Ben Amor',
      profile: 'Administrateur régional niveau 1',
      governorate: 'Sfax',
      status: 'Actif',
    },
    {
      id: 3,
      login: 's.ferchichi',
      fullName: 'Samia Ferchichi',
      profile: 'Administrateur régional niveau 2',
      governorate: 'Sfax',
      status: 'Actif',
    },
    {
      id: 4,
      login: 'a.mansour',
      fullName: 'Amine Mansour',
      profile: 'Administrateur régional niveau 2',
      governorate: 'Tunis',
      status: 'Actif',
    },
    {
      id: 5,
      login: 'k.ayari',
      fullName: 'Karim Ayari',
      profile: 'Administrateur régional niveau 3',
      governorate: 'Bizerte',
      status: 'Inactif',
    },
  ]);

  readonly columns: TableColumn[] = [
    { key: 'login', label: 'LOGIN', width: '20%' },
    { key: 'fullName', label: 'NOM ET PRÉNOM', width: '20%' },
    { key: 'profile', label: 'PROFIL', width: '25%' },
    { key: 'governorate', label: 'GOUVERNORAT', width: '20%' },
    { key: 'status', label: 'STATUT', type: 'status', width: '15%' },
  ];

  readonly userCount = computed(() => this.users().length);

  updateLogin(event: Event): void {
    this.login.set((event.target as HTMLInputElement).value);
  }

  updatePassword(event: Event): void {
    this.temporaryPassword.set(
      (event.target as HTMLInputElement).value
    );
  }

  updateProfile(event: Event): void {
    this.selectedProfile.set(
      (event.target as HTMLSelectElement).value
    );
  }

  updateLastName(event: Event): void {
    this.lastName.set((event.target as HTMLInputElement).value);
  }

  updateFirstName(event: Event): void {
    this.firstName.set((event.target as HTMLInputElement).value);
  }

  updateEmail(event: Event): void {
    this.email.set((event.target as HTMLInputElement).value);
  }

  updatePhone(event: Event): void {
    this.phone.set((event.target as HTMLInputElement).value);
  }

  updateGovernorate(event: Event): void {
    this.selectedGovernorate.set(
      (event.target as HTMLSelectElement).value
    );
  }

  updateLoginValue(value: string): void {
  this.login.set(value);
}

updatePasswordValue(value: string): void {
  this.temporaryPassword.set(value);
}

updateProfileValue(value: string): void {
  this.selectedProfile.set(value);
}

updateLastNameValue(value: string): void {
  this.lastName.set(value);
}

updateFirstNameValue(value: string): void {
  this.firstName.set(value);
}

updateEmailValue(value: string): void {
  this.email.set(value);
}

updatePhoneValue(value: string): void {
  this.phone.set(value);
}

updateGovernorateValue(value: string): void {
  this.selectedGovernorate.set(value);
}

// ========================================
// CONFIRMATION CRÉATION DU COMPTE
// ========================================

readonly showCreateConfirmation = signal(false);

openCreateConfirmation(): void {
  this.showCreateConfirmation.set(true);
}

confirmCreateUser(): void {
  this.showCreateConfirmation.set(false);
  this.createUser();
}

cancelCreateConfirmation(): void {
  this.showCreateConfirmation.set(false);
}

updateActiveValue(value: boolean): void {
  this.isActive.set(value);
}

  updateActive(event: Event): void {
    this.isActive.set(
      (event.target as HTMLInputElement).checked
    );
  }

  createUser(): void {
    const login = this.login().trim();
    const firstName = this.firstName().trim();
    const lastName = this.lastName().trim();
    const email = this.email().trim();

    if (!login || !firstName || !lastName || !email) {
      this.feedback.set('Veuillez remplir les champs obligatoires.');
      this.isError.set(true);
      return;
    }

    const exists = this.users().some(
      (user) => user.login.toLowerCase() === login.toLowerCase()
    );

    if (exists) {
      this.feedback.set('Ce login existe déjà.');
      this.isError.set(true);
      return;
    }

    const newUser: UserRecord = {
      id: Math.max(0, ...this.users().map((user) => user.id)) + 1,
      login,
      fullName: `${firstName} ${lastName}`,
      profile: this.selectedProfile(),
      governorate: this.selectedGovernorate(),
      status: this.isActive() ? 'Actif' : 'Inactif',
    };

    this.users.update((items) => [...items, newUser]);

    this.feedback.set('Le compte utilisateur a été créé.');
    this.isError.set(false);
  }

  cancel(): void {
    this.login.set('');
    this.temporaryPassword.set('');
    this.selectedProfile.set(this.profiles[0]);
    this.lastName.set('');
    this.firstName.set('');
    this.email.set('');
    this.phone.set('');
    this.selectedGovernorate.set(this.governorates[0]);
    this.isActive.set(true);
    this.feedback.set('');
  }
}
