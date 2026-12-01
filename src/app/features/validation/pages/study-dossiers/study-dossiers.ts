
import { Component, computed, signal } from '@angular/core';

import { TableColumn } from '../../../../core/models/financing.model';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface StudyDossier {
  id: number;
  reference: string;
  applicant: string;
  campaign: string;
  governorate: string;
  requestedAmount: number;
  proposedAmount: number | null;
  status: string;
}

@Component({
  selector: 'app-study-dossiers',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    AppButton,
    DataTable,
    FormField,
    SelectField,
    ReadonlyField,
    ConfirmationDialog,
  ],
  templateUrl: './study-dossiers.html',
  styleUrl: './study-dossiers.css',
})
export class StudyDossiers {
  readonly dossiers = signal<StudyDossier[]>([
    {
      id: 1,
      reference: 'DOS-2026-0148',
      applicant: 'Salma Gharbi',
      campaign: 'Artisanat 2026',
      governorate: 'Sfax',
      requestedAmount: 12000,
      proposedAmount: null,
      status: 'En étude',
    },
    {
      id: 2,
      reference: 'DOS-2026-0151',
      applicant: 'Ahmed Ben Ali',
      campaign: 'Services 2026',
      governorate: 'Sfax',
      requestedAmount: 8000,
      proposedAmount: null,
      status: 'En étude',
    },
    {
      id: 3,
      reference: 'DOS-2026-0155',
      applicant: 'Nour Hamdi',
      campaign: 'Artisanat 2026',
      governorate: 'Sousse',
      requestedAmount: 10000,
      proposedAmount: null,
      status: 'En étude',
    },
    {
      id: 4,
      reference: 'DOS-2026-0160',
      applicant: 'Karim Mansour',
      campaign: 'Élevage de bétail 2026',
      governorate: 'Kairouan',
      requestedAmount: 5000,
      proposedAmount: null,
      status: 'En étude',
    },
  ]);

  readonly selectedDossierId = signal(1);
  readonly proposedAmount = signal('12000');
  readonly commentFr = signal('Projet cohérent, atelier déjà équipé en partie.');
  readonly commentAr = signal('المشروع متماسك، الورشة مجهزة جزئيا.');

  readonly savedMessage = signal('');

  readonly selectedDossier = computed(
    () =>
      this.dossiers().find(
        (dossier) => dossier.id === this.selectedDossierId()
      ) ?? this.dossiers()[0]
  );

  readonly columns: TableColumn[] = [
    { key: 'reference', label: 'N° DE DOSSIER', width: '17%' },
    { key: 'applicant', label: 'DEMANDEUR', width: '17%' },
    { key: 'campaign', label: 'CAMPAGNE', width: '17%' },
    { key: 'governorate', label: 'GOUVERNORAT', width: '17%' },
    {
      key: 'requestedAmount',
      label: 'MONTANT DEMANDÉ',
      width: '17%',
    },
    { key: 'status', label: 'STATUT', type: 'status', width: '15%' },
  ];

  readonly tableRows = computed(() =>
    this.dossiers().map((dossier) => ({
      ...dossier,
      requestedAmount:
        this.formatAmount(dossier.requestedAmount) + ' DT',
    }))
  );

  readonly dossierCount = computed(() => this.dossiers().length);

  updateSelectedDossier(event: Event): void {
    const id = Number((event.target as HTMLSelectElement).value);
    const dossier = this.dossiers().find((item) => item.id === id);

    if (!dossier) return;

    this.selectedDossierId.set(id);
    this.proposedAmount.set(String(dossier.proposedAmount ?? dossier.requestedAmount));
    this.savedMessage.set('');
  }

  updateSelectedDossierValue(value: string): void {
  this.updateSelectedDossier({
    target: { value }
  } as unknown as Event);
}

updateProposedAmountValue(value: string): void {
  this.proposedAmount.set(value);
}

updateCommentFrValue(value: string): void {
  this.commentFr.set(value);
}

updateCommentArValue(value: string): void {
  this.commentAr.set(value);
}

  updateProposedAmount(event: Event): void {
    this.proposedAmount.set(
      (event.target as HTMLInputElement).value
    );
    this.savedMessage.set('');
  }

  updateCommentFr(event: Event): void {
    this.commentFr.set(
      (event.target as HTMLInputElement).value
    );
  }

  updateCommentAr(event: Event): void {
    this.commentAr.set(
      (event.target as HTMLInputElement).value
    );
  }

  formatAmount(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
      maximumFractionDigits: 0,
    }).format(amount);
  }

  readonly showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSaveProposedAmount(): void {
  this.showSaveConfirmation.set(false);
  this.saveProposedAmount();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

get formattedProposedAmount(): string {
  return this.formatAmount(Number(this.proposedAmount) || 0);
}

  saveProposedAmount(): void {
    const amount = Number(this.proposedAmount());

    if (!Number.isFinite(amount) || amount <= 0) {
      this.savedMessage.set('Veuillez saisir un montant proposé valide.');
      return;
    }

    this.dossiers.update((items) =>
      items.map((dossier) =>
        dossier.id === this.selectedDossierId()
          ? { ...dossier, proposedAmount: amount }
          : dossier
      )
    );

    this.savedMessage.set('Le montant proposé a été enregistré.');
  }

  cancel(): void {
    const dossier = this.selectedDossier();

    this.proposedAmount.set(
      String(dossier.proposedAmount ?? dossier.requestedAmount)
    );
    this.commentFr.set('');
    this.commentAr.set('');
    this.savedMessage.set('');
  }
}
