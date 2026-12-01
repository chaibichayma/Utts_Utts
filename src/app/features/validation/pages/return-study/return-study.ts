
import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';

import { TableColumn } from '../../../../core/models/financing.model';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface ReturnedDossier {
  reference: string;
  applicant: string;
  reason: string;
  returnDate: string;
  status: string;
}

@Component({
  selector: 'app-return-study',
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
  templateUrl: './return-study.html',
  styleUrl: './return-study.css',
})
export class ReturnStudy {

  constructor(private readonly router: Router) {}

  // DOSSIER SÉLECTIONNÉ
  readonly selectedDossier = signal('DOS-2026-0148 · Salma Gharbi');

  readonly dossierOptions = [
    'DOS-2026-0148 · Salma Gharbi',
    'DOS-2026-0139 · Mohamed Jebali',
  ];

  // ÉTAPE
  readonly currentStep = 'Retour d’étude';

  // MOTIFS
  readonly reasonFR = signal('Justificatif de domicile manquant.');

  readonly reasonAR = signal('وثيقة إثبات الإقامة غير متوفرة.');

  // COLONNES DU TABLEAU
  readonly columns: TableColumn[] = [
    {
      key: 'reference',
      label: 'N° DE DOSSIER',
      width: '20%',
      sortable: false,
    },
    {
      key: 'applicant',
      label: 'DEMANDEUR',
      width: '20%',
      sortable: false,
    },
    {
      key: 'reason',
      label: 'MOTIF',
      width: '20%',
      sortable: false,
    },
    {
      key: 'returnDate',
      label: 'DATE DU RETOUR',
      width: '20%',
      sortable: false,
    },
    {
      key: 'status',
      label: 'STATUT',
      width: '20%',
      type: 'status',
      sortable: false,
    },
  ];

  // DOSSIERS RETOURNÉS
  readonly returnedDossiers = signal<ReturnedDossier[]>([
    {
      reference: 'DOS-2026-0148',
      applicant: 'Salma Gharbi',
      reason: 'Justificatif de domicile manquant',
      returnDate: '28/04/2026',
      status: 'Retourné',
    },
    {
      reference: 'DOS-2026-0139',
      applicant: 'Mohamed Jebali',
      reason: 'Devis des équipements illisible',
      returnDate: '22/04/2026',
      status: 'Retourné',
    },
  ]);

  readonly showReturnConfirmation = signal(false);

openReturnConfirmation(): void {
  this.showReturnConfirmation.set(true);
}

confirmReturnDossier(): void {
  this.showReturnConfirmation.set(false);
  this.returnDossier();
}

cancelReturnConfirmation(): void {
  this.showReturnConfirmation.set(false);
}

  // MODIFICATION DU DOSSIER
  onDossierChange(value: string): void {
    this.selectedDossier.set(value);
  }

  onReasonFRChange(value: string): void {
    this.reasonFR.set(value);
  }

  onReasonARChange(value: string): void {
    this.reasonAR.set(value);
  }

  // ANNULER
  cancel(): void {
    this.router.navigateByUrl('/validation');
  }

  // RETOURNER LE DOSSIER
  returnDossier(): void {
    if (!this.reasonFR().trim() || !this.reasonAR().trim()) {
      alert('Veuillez renseigner le motif du retour en français et en arabe.');
      return;
    }

    const confirmed = confirm(
      `Confirmer le retour du dossier ${this.selectedDossier()} ?`
    );

    if (!confirmed) {
      return;
    }

    alert('Le dossier a été retourné pour complément.');
  }
}
