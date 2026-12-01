
import { Component, computed, signal } from '@angular/core';

import { TableColumn } from '../../../../core/models/financing.model';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface PermissionAction {
  code: string;
  description: string;
}

interface ProfileRight {
  code: string;
  description: string;
  granted: string;
}

interface ProfilePermissions {
  [profile: string]: ProfileRight[];
}

@Component({
  selector: 'app-permissions',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    AppButton,
    DataTable,
    FormField,
    SelectField,
    SummaryHeader,
    ConfirmationDialog,
  ],
  templateUrl: './permissions.html',
  styleUrl: './permissions.css'
})
export class Permissions {

  // =====================================
  // NOUVELLE ACTION
  // =====================================

  readonly actionCode = signal('FILE_VALIDATE');
  readonly actionDescription = signal('Valider un dossier de financement');

  readonly actions = signal<PermissionAction[]>([
    {
      code: 'FILE_VALIDATE',
      description: 'Valider un dossier de financement'
    },
    {
      code: 'CAMPAIGN_BUDGET',
      description: 'Définir le budget d’une campagne'
    },
    {
      code: 'FILE_ENTER',
      description: 'Saisir un dossier'
    },
    {
      code: 'AUDIT_VIEW',
      description: 'Consulter le journal d’audit'
    }
  ]);

  // =====================================
  // PROFILS
  // =====================================

  readonly profileOptions = [
    'Administrateur système',
    'Administrateur central niveau 1',
    'Administrateur central niveau 2',
    'Administrateur régional niveau 1',
    'Administrateur régional niveau 2',
    'Administrateur régional niveau 3'
  ];

  readonly selectedProfile = signal(
    'Administrateur central niveau 1'
  );

  readonly selectedAction = signal('FILE_VALIDATE');

  // =====================================
  // DROITS PAR PROFIL
  // =====================================

  readonly rightsByProfile = signal<ProfilePermissions>({
    'Administrateur central niveau 1': [
      {
        code: 'FILE_VALIDATE',
        description: 'Valider un dossier de financement',
        granted: 'Oui'
      },
      {
        code: 'CAMPAIGN_BUDGET',
        description: 'Définir le budget d’une campagne',
        granted: 'Oui'
      },
      {
        code: 'FILE_ENTER',
        description: 'Saisir un dossier',
        granted: 'Non'
      },
      {
        code: 'AUDIT_VIEW',
        description: 'Consulter le journal d’audit',
        granted: 'Oui'
      }
    ],
    'Administrateur système': [
      {
        code: 'FILE_VALIDATE',
        description: 'Valider un dossier de financement',
        granted: 'Oui'
      },
      {
        code: 'CAMPAIGN_BUDGET',
        description: 'Définir le budget d’une campagne',
        granted: 'Oui'
      },
      {
        code: 'FILE_ENTER',
        description: 'Saisir un dossier',
        granted: 'Oui'
      },
      {
        code: 'AUDIT_VIEW',
        description: 'Consulter le journal d’audit',
        granted: 'Oui'
      }
    ]
  });

  // =====================================
  // TABLEAU
  // =====================================

  readonly rightColumns: TableColumn[] = [
    { key: 'code', label: 'CODE', width: '33%' },
    { key: 'description', label: 'DESCRIPTION', width: '34%' },
    { key: 'granted', label: 'ACCORDÉ', type: 'status', width: '33%' }
  ];

  readonly profileRights = computed(() =>
    this.rightsByProfile()[this.selectedProfile()] ?? []
  );

  readonly rightsDescription = computed(() =>
    `${this.profileRights().length} droits accordés.`
  );

  readonly rightsTitle = computed(() =>
    `Droits du profil ${this.selectedProfile()}`
  );

  readonly actionOptions = computed(() =>
    this.actions().map(action => action.code)
  );

  // =====================================
  // MISE À JOUR DES CHAMPS
  // =====================================

  updateActionCode(value: string): void {
    this.actionCode.set(value);
  }

  // =====================================
// CONFIRMATION ATTRIBUTION DU DROIT
// =====================================

readonly showGrantConfirmation = signal(false);

openGrantConfirmation(): void {
  this.showGrantConfirmation.set(true);
}

confirmGrantRight(): void {
  this.showGrantConfirmation.set(false);
  this.grantRight();
}

cancelGrantConfirmation(): void {
  this.showGrantConfirmation.set(false);
}

  updateActionDescription(value: string): void {
    this.actionDescription.set(value);
  }

  updateProfile(value: string): void {
    this.selectedProfile.set(value);
  }

  updateSelectedAction(value: string): void {
    this.selectedAction.set(value);
  }

  // =====================================
  // ENREGISTRER UNE NOUVELLE ACTION
  // =====================================

  saveAction(): void {
    const code = this.actionCode().trim().toUpperCase();
    const description = this.actionDescription().trim();

    if (!code || !description) {
      alert('Veuillez remplir le code et la description.');
      return;
    }

    const exists = this.actions().some(
      action => action.code.toLowerCase() === code.toLowerCase()
    );

    if (exists) {
      alert('Cette action existe déjà.');
      return;
    }

    this.actions.update(items => [
      ...items,
      { code, description }
    ]);

    this.selectedAction.set(code);

    alert('Action enregistrée avec succès.');
  }

  // =====================================
  // ACCORDER UN DROIT
  // =====================================

  grantRight(): void {
    const profile = this.selectedProfile();
    const action = this.actions().find(
      item => item.code === this.selectedAction()
    );

    if (!action) {
      alert('Veuillez sélectionner une action valide.');
      return;
    }

    const currentRights = this.rightsByProfile()[profile] ?? [];

    const existingRight = currentRights.some(
      right => right.code === action.code
    );

    if (existingRight) {
      this.rightsByProfile.update(current => ({
        ...current,
        [profile]: current[profile].map(right =>
          right.code === action.code
            ? { ...right, granted: 'Oui' }
            : right
        )
      }));
    } else {
      this.rightsByProfile.update(current => ({
        ...current,
        [profile]: [
          ...currentRights,
          {
            code: action.code,
            description: action.description,
            granted: 'Oui'
          }
        ]
      }));
    }

    alert('Droit accordé au profil avec succès.');
  }

  // =====================================
  // ANNULER
  // =====================================

  cancel(): void {
    this.actionCode.set('');
    this.actionDescription.set('');
    this.selectedAction.set(this.actions()[0]?.code ?? '');
  }
}
