
import { Component, computed, signal } from '@angular/core';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { ToggleField } from '../../../../shared/components/toggle-field/toggle-field';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface DynamicField {
  ordre: number;
  code: string;
  libelleFr: string;
  libelleAr: string;
  type: string;
  obligatoire: string;
  campagne: string;
}

@Component({
  selector: 'app-dynamic-fields',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    SummaryHeader,
    SelectField,
    FormField,
    DataTable,
    AppButton,
    ToggleField,
    ConfirmationDialog,
  ],
  templateUrl: './dynamic-fields.html',
  styleUrl: './dynamic-fields.css'
})
export class DynamicFields {

  // CAMPAGNE
  selectedCampaign = signal('Artisanat 2026');

  campaignOptions = [
    'Artisanat 2026',
    'Artisanat 2027',
    'Programme agricole 2026',
    'Programme entrepreneuriat 2026'
  ];

  // FORMULAIRE
  code = signal('SURFACE_ATELIER');
  labelFr = signal("Surface de l'atelier (m²)");
  labelAr = signal('مساحة الورشة (م²)');
  selectedType = signal('Nombre');
  ordre = signal('3');
  obligatoire = signal(false);

  typeOptions = [
    'Texte',
    'Nombre',
    'Date',
    'Oui / Non'
  ];

  // CHAMPS EXISTANTS
  dynamicFields = signal<DynamicField[]>([
    {
      ordre: 1,
      code: 'EQUIPEMENTS',
      libelleFr: 'Équipements à acquérir',
      libelleAr: 'المعدات المطلوب اقتناؤها',
      type: 'Texte',
      obligatoire: 'Oui',
      campagne: 'Artisanat 2026'
    },
    {
      ordre: 2,
      code: 'EMPLOIS',
      libelleFr: 'Emplois prévus',
      libelleAr: 'مواطن الشغل المتوقعة',
      type: 'Nombre',
      obligatoire: 'Oui',
      campagne: 'Artisanat 2026'
    },
    {
      ordre: 3,
      code: 'SURFACE_ATELIER',
      libelleFr: "Surface de l'atelier (m²)",
      libelleAr: 'مساحة الورشة (م²)',
      type: 'Nombre',
      obligatoire: 'Non',
      campagne: 'Artisanat 2026'
    },
    {
      ordre: 4,
      code: 'EXPERIENCE',
      libelleFr: "Années d'expérience",
      libelleAr: 'سنوات الخبرة',
      type: 'Nombre',
      obligatoire: 'Non',
      campagne: 'Artisanat 2026'
    }
  ]);

  // FILTRAGE PAR CAMPAGNE
  campaignFields = computed(() =>
    this.dynamicFields()
      .filter(field => field.campagne === this.selectedCampaign())
      .sort((a, b) => a.ordre - b.ordre)
  );

  fieldsDescription = computed(() =>
    `${this.campaignFields().length} champs définis.`
  );

  // COLONNES DU TABLEAU
  fieldColumns = [
    { key: 'ordre', label: 'ORDRE' },
    { key: 'code', label: 'CODE' },
    { key: 'libelleFr', label: 'LIBELLÉ - FR' },
    { key: 'libelleAr', label: 'LIBELLÉ - AR' },
    { key: 'type', label: 'TYPE' },
    { key: 'obligatoire', label: 'OBLIGATOIRE' }
  ];

  fieldRows = computed(() =>
    this.campaignFields().map(field => ({
      ordre: field.ordre,
      code: field.code,
      libelleFr: field.libelleFr,
      libelleAr: field.libelleAr,
      type: field.type,
      obligatoire: field.obligatoire
    }))
  );

  // CONFIRMATION D'AJOUT
showAddConfirmation = signal(false);

openAddConfirmation(): void {
  this.showAddConfirmation.set(true);
}

confirmAddField(): void {
  this.showAddConfirmation.set(false);
  this.addField();
}

cancelAddConfirmation(): void {
  this.showAddConfirmation.set(false);
}

  // ÉVÉNEMENTS
  onCampaignChange(value: string): void {
    this.selectedCampaign.set(value);
    this.resetForm();
  }

  onCodeChange(value: string): void {
    this.code.set(value);
  }

  onLabelFrChange(value: string): void {
    this.labelFr.set(value);
  }

  onLabelArChange(value: string): void {
    this.labelAr.set(value);
  }

  onTypeChange(value: string): void {
    this.selectedType.set(value);
  }

  onOrderChange(value: string): void {
    this.ordre.set(value);
  }

  onRequiredChange(value: boolean): void {
    this.obligatoire.set(value);
  }

  // AJOUTER UN CHAMP
  addField(): void {
    const codeValue = this.code().trim().toUpperCase();

    if (
      !codeValue ||
      !this.labelFr().trim() ||
      !this.labelAr().trim() ||
      !this.ordre().trim()
    ) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    const orderValue = Number(this.ordre());

    if (!Number.isInteger(orderValue) || orderValue <= 0) {
      alert("L'ordre doit être un nombre entier positif.");
      return;
    }

    const duplicateCode = this.campaignFields().some(
      field => field.code.toUpperCase() === codeValue
    );

    if (duplicateCode) {
      alert('Ce code existe déjà dans cette campagne.');
      return;
    }

    const duplicateOrder = this.campaignFields().some(
      field => field.ordre === orderValue
    );

    if (duplicateOrder) {
      alert('Cet ordre est déjà utilisé dans cette campagne.');
      return;
    }

    const newField: DynamicField = {
      ordre: orderValue,
      code: codeValue,
      libelleFr: this.labelFr().trim(),
      libelleAr: this.labelAr().trim(),
      type: this.selectedType(),
      obligatoire: this.obligatoire() ? 'Oui' : 'Non',
      campagne: this.selectedCampaign()
    };

    this.dynamicFields.update(fields => [...fields, newField]);

    this.resetForm();

    alert('Champ ajouté avec succès.');
  }

  // RÉINITIALISER LE FORMULAIRE
  resetForm(): void {
    const fields = this.campaignFields();

    const nextOrder = fields.length > 0
      ? Math.max(...fields.map(field => field.ordre)) + 1
      : 1;

    this.code.set('');
    this.labelFr.set('');
    this.labelAr.set('');
    this.selectedType.set('Texte');
    this.ordre.set(String(nextOrder));
    this.obligatoire.set(false);
  }

  // ANNULER
  cancel(): void {
    this.resetForm();
  }
}
