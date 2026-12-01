
import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { InfoAlert } from '../../../../shared/components/info-alert/info-alert';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

@Component({
  selector: 'app-final-validation',
  standalone: true,
  imports: [
    PageHeader,
    InfoAlert,
    AppCard,
    SummaryHeader,
    ConfirmationDialog,
    SelectField,
    FormField,
    ReadonlyField,
    AppButton,
  ],
  templateUrl: './final-validation.html',
  styleUrl: './final-validation.css',
})
export class FinalValidation {

  constructor(private readonly router: Router) {}

  // DOSSIER
  readonly selectedDossier = signal(
    'DOS-2026-0148 · Salma Gharbi'
  );

  readonly dossierOptions = [
    'DOS-2026-0148 · Salma Gharbi',
    'DOS-2026-0139 · Mohamed Jebali',
  ];

  // MONTANT DEMANDÉ
  readonly requestedAmount = '12 000 DT';

  // MONTANT APPROUVÉ
  readonly approvedAmount = signal('12 000');

  // DÉCISION FINALE
  readonly selectedDecision = signal('Accord');

  readonly decisionOptions = [
    'Accord',
    'Refus',
  ];

  // VALIDATEUR
  readonly validator = 'Hatem Zribi';

  // DATE DE VALIDATION
  readonly validationDate = signal('2026-05-12');

  // COMMENTAIRES
  readonly commentFR = signal(
    'Dossier validé, convention à générer.'
  );

  readonly commentAR = signal(
    'تمت المصادقة على الملف، يجب إعداد الاتفاقية.'
  );

  // CHANGEMENTS
  onDossierChange(value: string): void {
    this.selectedDossier.set(value);
  }

  onDecisionChange(value: string): void {
    this.selectedDecision.set(value);
  }

  onAmountChange(value: string): void {
    this.approvedAmount.set(value);
  }

  onDateChange(value: string): void {
    this.validationDate.set(value);
  }

  onCommentFRChange(value: string): void {
    this.commentFR.set(value);
  }

  onCommentARChange(value: string): void {
    this.commentAR.set(value);
  }

  readonly showValidationConfirmation = signal(false);

openValidationConfirmation(): void {
  this.showValidationConfirmation.set(true);
}

confirmValidation(): void {
  this.showValidationConfirmation.set(false);
  this.validateDossier();
}

cancelValidationConfirmation(): void {
  this.showValidationConfirmation.set(false);
}

  // ANNULER
  cancel(): void {
    this.router.navigateByUrl('/validation');
  }

  // VALIDER
  validateDossier(): void {
  if (
    !this.approvedAmount().trim() ||
    !this.validationDate() ||
    !this.commentFR().trim() ||
    !this.commentAR().trim()
  ) {
    alert('Veuillez compléter tous les champs obligatoires.');
    return;
  }

  if (Number(this.approvedAmount().replace(/\s/g, '')) <= 0) {
    alert('Le montant approuvé doit être supérieur à zéro.');
    return;
  }

  alert('Le dossier a été validé avec succès.');
}
}
