
import { Component, signal, inject } from '@angular/core';
import { Location } from '@angular/common';

import { PageHeader } from '../../../shared/components/page-header/page-header';
import { AppCard } from '../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../shared/components/select-field/select-field';
import { ReadonlyField } from '../../../shared/components/readonly-field/readonly-field';
import { FormField } from '../../../shared/components/form-field/form-field';
import { DataTable } from '../../../shared/components/data-table/data-table';
import { AppButton } from '../../../shared/components/app-button/app-button';

import { TableColumn } from '../../../core/models/financing.model';
import { ConfirmationDialog } from '../../../shared/components/confirmation-dialog/confirmation-dialog';

@Component({
  selector: 'app-study-validation',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    SummaryHeader,
    SelectField,
    ReadonlyField,
    FormField,
    DataTable,
    AppButton,
     ConfirmationDialog,
  ],
  templateUrl: './study-validation.html',
  styleUrl: './study-validation.css',
})
export class StudyValidation {

  private readonly location = inject(Location);

  // DOSSIER SÉLECTIONNÉ
  readonly selectedDossier = signal('DOS-2026-0148 · Salma Gharbi');

  readonly dossierOptions = [
    'DOS-2026-0148 · Salma Gharbi',
    'DOS-2026-0152 · Nader Kammoun',
    'DOS-2026-0160 · Rim Jallouli',
  ];

  // MONTANT
  readonly proposedAmount = signal('12 000 DT');

  // DÉCISION
  readonly selectedDecision = signal('Accord');

  readonly decisionOptions = [
    'Accord',
    'Mise en attente',
    'Refus',
  ];

  // COMMENTAIRES
  readonly commentFR = signal('Accord sur le montant proposé.');
  readonly commentAR = signal('الموافقة على المبلغ المقترح.');

  // HISTORIQUE DES DÉCISIONS
  readonly historyColumns: TableColumn[] = [
    {
      key: 'step',
      label: 'ÉTAPE',
      width: '20%',
      sortable: false,
    },
    {
      key: 'decision',
      label: 'DÉCISION',
      width: '20%',
      type: 'status',
      sortable: false,
    },
    {
      key: 'amount',
      label: 'MONTANT PROPOSÉ',
      width: '20%',
      sortable: false,
    },
    {
      key: 'user',
      label: 'UTILISATEUR',
      width: '20%',
      sortable: false,
    },
    {
      key: 'date',
      label: 'DATE',
      width: '20%',
      sortable: false,
    },
  ];

  readonly historyRows = signal<object[]>([
    {
      step: 'Retour d’étude',
      decision: 'Retourné',
      amount: '—',
      user: 'Hatem Zribi',
      date: '28/04/2026',
    },
    {
      step: 'Validation de l’étude',
      decision: 'En attente',
      amount: '12 000 DT',
      user: 'Hatem Zribi',
      date: '10/05/2026',
    },
  ]);

  // MODIFICATION DES CHAMPS
  onDossierChange(value: string): void {
    this.selectedDossier.set(value);
  }

  onDecisionChange(value: string): void {
    this.selectedDecision.set(value);
  }

  onCommentFRChange(value: string): void {
    this.commentFR.set(value);
  }

  onCommentARChange(value: string): void {
    this.commentAR.set(value);
  }

  readonly showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSaveDecision(): void {
  this.showSaveConfirmation.set(false);
  this.saveDecision();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

  // ANNULER
  cancel(): void {
    this.location.back();
  }

  // ENREGISTRER LA DÉCISION
  saveDecision(): void {
    const now = new Date();

    const date = new Intl.DateTimeFormat('fr-FR').format(now);

    const newRow = {
      step: 'Validation de l’étude',
      decision:
        this.selectedDecision() === 'Mise en attente'
          ? 'En attente'
          : this.selectedDecision(),
      amount: this.proposedAmount(),
      user: 'Administrateur régional',
      date,
    };

    this.historyRows.update(rows => [...rows, newRow]);

    alert('La décision a été enregistrée.');
  }
}
