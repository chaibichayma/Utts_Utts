
import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

@Component({
  selector: 'app-visit-entry',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    SelectField,
    ReadonlyField,
    FormField,
    AppButton,
    SummaryHeader,
    ConfirmationDialog,
  ],
  templateUrl: './visit-entry.html',
  styleUrl: './visit-entry.css',
})
export class VisitEntry {

  constructor(private readonly router: Router) {}

  // DOSSIER

  readonly dossierOptions = [
    'DOS-2026-0148 · Salma Gharbi',
    'DOS-2026-0139 · Mohamed Jebali',
    'DOS-2026-0151 · Ahmed Ben Ali',
  ];

  readonly selectedDossier = signal(
    'DOS-2026-0148 · Salma Gharbi'
  );

  // DATES

  readonly plannedDate = '20/07/2026';

  readonly realizationDate = signal('2026-07-21');

  // STATUT

  readonly visitStatuses = [
    'Réalisée',
    'Planifiée',
    'Annulée',
  ];

  readonly selectedStatus = signal('Réalisée');

  // AVANCEMENT

  readonly progressPercentage = signal('65');

  // CONSTATS

  readonly observationFR = signal(
    'Atelier équipé, première commande livrée.'
  );

  readonly observationAR = signal(
    'الورشة مجهزة وتم تسليم الطلبية الأولى.'
  );

  // RECOMMANDATIONS

  readonly recommendationTypes = [
    'Formation',
    'Financement supplémentaire',
    'Accompagnement technique',
    'Autre',
  ];

  readonly selectedRecommendation = signal('Formation');

  readonly recommendationFR = signal(
    'Formation en gestion de stock.'
  );

  readonly recommendationAR = signal(
    'تكوين في تصرف المخزون.'
  );

  // MODIFICATION DES VALEURS

  onDossierChange(value: string): void {
    this.selectedDossier.set(value);
  }

  onStatusChange(value: string): void {
    this.selectedStatus.set(value);
  }

  onRealizationDateChange(value: string): void {
    this.realizationDate.set(value);
  }

  onProgressChange(value: string): void {
    this.progressPercentage.set(value);
  }

  onObservationFRChange(value: string): void {
    this.observationFR.set(value);
  }

  onObservationARChange(value: string): void {
    this.observationAR.set(value);
  }

  onRecommendationTypeChange(value: string): void {
    this.selectedRecommendation.set(value);
  }

  onRecommendationFRChange(value: string): void {
    this.recommendationFR.set(value);
  }

  onRecommendationARChange(value: string): void {
    this.recommendationAR.set(value);
  }

  // ANNULER

  cancel(): void {
    this.router.navigateByUrl('/field-monitoring/planning');
  }

  readonly showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSaveVisit(): void {
  this.showSaveConfirmation.set(false);
  this.saveVisit();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

  // ENREGISTRER

  saveVisit(): void {
    const percentage = Number(this.progressPercentage());

    if (
      !this.selectedDossier() ||
      !this.realizationDate() ||
      !this.selectedStatus() ||
      !this.progressPercentage().trim() ||
      !this.observationFR().trim() ||
      !this.observationAR().trim() ||
      !this.selectedRecommendation() ||
      !this.recommendationFR().trim() ||
      !this.recommendationAR().trim()
    ) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    if (
      !Number.isFinite(percentage) ||
      percentage < 0 ||
      percentage > 100
    ) {
      alert('Le pourcentage doit être compris entre 0 et 100.');
      return;
    }

    const visitData = {
      dossier: this.selectedDossier(),
      plannedDate: this.plannedDate,
      realizationDate: this.realizationDate(),
      status: this.selectedStatus(),
      progressPercentage: percentage,
      observationFR: this.observationFR(),
      observationAR: this.observationAR(),
      recommendationType: this.selectedRecommendation(),
      recommendationFR: this.recommendationFR(),
      recommendationAR: this.recommendationAR(),
    };

    console.log('Données de la visite :', visitData);

    alert('La visite a été enregistrée avec succès.');
  }
}
