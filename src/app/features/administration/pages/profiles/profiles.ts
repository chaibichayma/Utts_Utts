
import { Component, computed, signal } from '@angular/core';

import { TableColumn } from '../../../../core/models/financing.model';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface ProfileRecord {
  id: number;
  label: string;
  users: number;
  rights: string;
}

@Component({
  selector: 'app-profiles',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    AppButton,
    DataTable,
    FormField,
    SummaryHeader,
    ConfirmationDialog,
  ],
  templateUrl: './profiles.html',
  styleUrl: './profiles.css'
})
export class Profiles {

  // =====================================
  // FORMULAIRE
  // =====================================

  readonly label = signal('Administrateur régional niveau 2');

  // =====================================
  // PROFILS EXISTANTS
  // =====================================

  readonly profiles = signal<ProfileRecord[]>([
    {
      id: 1,
      label: 'Administrateur système',
      users: 1,
      rights: 'Tous les droits'
    },
    {
      id: 2,
      label: 'Administrateur central niveau 1',
      users: 2,
      rights: 'Validation et budgets'
    },
    {
      id: 3,
      label: 'Administrateur central niveau 2',
      users: 2,
      rights: 'Consultation des indicateurs'
    },
    {
      id: 4,
      label: 'Administrateur régional niveau 1',
      users: 8,
      rights: 'Saisie et suivi'
    },
    {
      id: 5,
      label: 'Administrateur régional niveau 2',
      users: 6,
      rights: 'Recouvrement et contentieux'
    },
    {
      id: 6,
      label: 'Administrateur régional niveau 3',
      users: 4,
      rights: 'Consultation régionale'
    }
  ]);

  // =====================================
  // TABLEAU
  // =====================================

  readonly profileCount = computed(() => this.profiles().length);

  readonly profilesDescription = computed(() =>
    `${this.profileCount()} profils.`
  );

  readonly columns: TableColumn[] = [
    { key: 'label', label: 'LIBELLÉ', width: '34%' },
    { key: 'users', label: 'UTILISATEURS', width: '33%' },
    { key: 'rights', label: 'DROITS ACCORDÉS', width: '33%' }
  ];

  // =====================================
  // MISE À JOUR DU CHAMP
  // =====================================

  updateLabel(value: string): void {
    this.label.set(value);
  }

  // =====================================
  // ENREGISTRER UN PROFIL
  // =====================================

  saveProfile(): void {
    const labelValue = this.label().trim();

    if (!labelValue) {
      alert('Veuillez saisir le libellé du profil.');
      return;
    }

    const exists = this.profiles().some(
      profile => profile.label.toLowerCase() === labelValue.toLowerCase()
    );

    if (exists) {
      alert('Ce profil existe déjà.');
      return;
    }

    const newProfile: ProfileRecord = {
      id: Math.max(0, ...this.profiles().map(profile => profile.id)) + 1,
      label: labelValue,
      users: 0,
      rights: 'Aucun droit attribué'
    };

    this.profiles.update(items => [...items, newProfile]);

    alert('Profil enregistré avec succès.');

    this.resetForm();
  }

  // =====================================
  // RÉINITIALISER LE FORMULAIRE
  // =====================================

  resetForm(): void {
    this.label.set('');
  }

  // =====================================
// CONFIRMATION ENREGISTREMENT DU PROFIL
// =====================================

readonly showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSaveProfile(): void {
  this.showSaveConfirmation.set(false);
  this.saveProfile();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

  // =====================================
  // ANNULER
  // =====================================

  cancel(): void {
    this.resetForm();
  }
}
