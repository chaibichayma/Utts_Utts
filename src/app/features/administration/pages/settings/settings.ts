
import { Component, signal } from '@angular/core';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { TableColumn } from '../../../../core/models/financing.model';


interface SystemSetting {
  identifier: string;
  value: string;
  description: string;
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    PageHeader,
    SummaryHeader,
    AppCard,
    FormField,
    DataTable,
    AppButton
  ],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings {

  // Formulaire
  readonly form = signal<SystemSetting>({
    identifier: '',
    value: '',
    description: ''
  });

  // Paramètres existants
  readonly settings = signal<SystemSetting[]>([
    {
      identifier: 'notification.rappel.jours',
      value: '7',
      description: "Jours avant l'échéance pour le rappel de traite"
    },
    {
      identifier: 'dossier.duree.max.mois',
      value: '60',
      description: 'Durée maximale de remboursement, en mois'
    },
    {
      identifier: 'sauvegarde.frequence',
      value: 'hebdomadaire',
      description: 'Fréquence de la sauvegarde complète'
    },
    {
      identifier: 'upload.taille.max.mo',
      value: '10',
      description: "Taille maximale d'un fichier téléversé, en Mo"
    }
  ]);

  // Colonnes du tableau
  readonly columns: TableColumn[] = [
    { key: 'identifier', label: 'Identifiant' },
    { key: 'value', label: 'Valeur' },
    { key: 'description', label: 'Description' }
  ];

  // Modifier un champ
  updateField(
    field: keyof SystemSetting,
    value: string
  ): void {
    this.form.update(current => ({
      ...current,
      [field]: value
    }));
  }

  // Enregistrer un paramètre
  save(): void {
    const value = this.form();

    if (
      !value.identifier.trim() ||
      !value.value.trim() ||
      !value.description.trim()
    ) {
      return;
    }

    const identifier = value.identifier.trim();

    const existingIndex = this.settings().findIndex(
      item =>
        item.identifier.toLowerCase() === identifier.toLowerCase()
    );

    if (existingIndex !== -1) {
      // Mettre à jour le paramètre existant
      this.settings.update(items =>
        items.map((item, index) =>
          index === existingIndex
            ? {
                ...item,
                value: value.value.trim(),
                description: value.description.trim()
              }
            : item
        )
      );
    } else {
      // Ajouter un nouveau paramètre
      this.settings.update(items => [
        ...items,
        {
          identifier,
          value: value.value.trim(),
          description: value.description.trim()
        }
      ]);
    }

    this.cancel();
  }

  // Réinitialiser le formulaire
  cancel(): void {
    this.form.set({
      identifier: '',
      value: '',
      description: ''
    });
  }
}
