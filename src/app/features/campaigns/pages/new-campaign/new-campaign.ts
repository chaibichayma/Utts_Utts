
import { Component, signal } from '@angular/core';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

@Component({
  selector: 'app-new-campaign',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    SummaryHeader,
    SelectField,
    FormField,
    AppButton,
    ConfirmationDialog,
  ],
  templateUrl: './new-campaign.html',
  styleUrl: './new-campaign.css'
})
export class NewCampaign {

  // SOURCE DE FINANCEMENT
  selectedSource = signal('Fonds de soutien');

  sourceOptions = [
    'Fonds de soutien',
    'Financement international',
    'Fonds propres',
    'Subvention publique'
  ];

  // PROJET
  selectedProject = signal('Programme artisanat');

  projectOptions = [
    'Programme artisanat',
    'Programme agricole',
    'Programme entrepreneuriat',
    'Programme développement local'
  ];

  // CODE
  code = signal('CAM-ART-27');

  // STATUT
  selectedStatus = signal('Brouillon');

  statusOptions = [
    'Brouillon',
    'En préparation',
    'Active',
    'Clôturée'
  ];

  // LIBELLÉS
  labelFr = signal('Artisanat 2027');
  labelAr = signal('الحرف اليدوية 2027');

  // PÉRIODE
  startDate = signal('2027-01-01');
  endDate = signal('2027-12-31');

  // FRÉQUENCE DES VISITES
  visitFrequency = signal('60');

  // ÉVÉNEMENTS
  onSourceChange(value: string): void {
    this.selectedSource.set(value);
  }

  onProjectChange(value: string): void {
    this.selectedProject.set(value);
  }

  onCodeChange(value: string): void {
    this.code.set(value);
  }

  // CONFIRMATION DE CRÉATION
showCreateConfirmation = signal(false);

openCreateConfirmation(): void {
  this.showCreateConfirmation.set(true);
}

confirmCreateCampaign(): void {
  this.showCreateConfirmation.set(false);
  this.createCampaign();
}

cancelCreateConfirmation(): void {
  this.showCreateConfirmation.set(false);
}

  onStatusChange(value: string): void {
    this.selectedStatus.set(value);
  }

  onLabelFrChange(value: string): void {
    this.labelFr.set(value);
  }

  onLabelArChange(value: string): void {
    this.labelAr.set(value);
  }

  onStartDateChange(value: string): void {
    this.startDate.set(value);
  }

  onEndDateChange(value: string): void {
    this.endDate.set(value);
  }

  onVisitFrequencyChange(value: string): void {
    this.visitFrequency.set(value);
  }

  // CRÉER LA CAMPAGNE
  createCampaign(): void {
    if (
      !this.code().trim() ||
      !this.labelFr().trim() ||
      !this.labelAr().trim() ||
      !this.startDate() ||
      !this.endDate() ||
      !this.visitFrequency()
    ) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    if (new Date(this.endDate()) < new Date(this.startDate())) {
      alert('La date de fin doit être postérieure à la date de début.');
      return;
    }

    if (Number(this.visitFrequency()) <= 0) {
      alert('La fréquence des visites doit être supérieure à zéro.');
      return;
    }

    const campaign = {
      source: this.selectedSource(),
      project: this.selectedProject(),
      code: this.code(),
      status: this.selectedStatus(),
      labelFr: this.labelFr(),
      labelAr: this.labelAr(),
      startDate: this.startDate(),
      endDate: this.endDate(),
      visitFrequency: Number(this.visitFrequency())
    };

    console.log('Nouvelle campagne :', campaign);

    alert('La campagne a été créée avec succès.');
  }

  // ANNULER
  cancel(): void {
    this.selectedSource.set('Fonds de soutien');
    this.selectedProject.set('Programme artisanat');
    this.code.set('CAM-ART-27');
    this.selectedStatus.set('Brouillon');
    this.labelFr.set('Artisanat 2027');
    this.labelAr.set('الحرف اليدوية 2027');
    this.startDate.set('2027-01-01');
    this.endDate.set('2027-12-31');
    this.visitFrequency.set('60');
  }
}
