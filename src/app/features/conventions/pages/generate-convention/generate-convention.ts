
import { Component, computed, signal } from '@angular/core';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { InfoAlert } from '../../../../shared/components/info-alert/info-alert';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface ApprovedDossier {
  id: number;
  reference: string;
  beneficiary: string;
  approvedAmount: number;
  guarantorsCount: number;
}

@Component({
  selector: 'app-generate-convention',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    AppButton,
    InfoAlert,
    SelectField,
    ReadonlyField,
    ConfirmationDialog,
  ],
  templateUrl: './generate-convention.html',
  styleUrl: './generate-convention.css',
})
export class GenerateConvention {
  readonly dossiers = signal<ApprovedDossier[]>([
    {
      id: 1,
      reference: 'DOS-2026-0151',
      beneficiary: 'Ahmed Ben Ali',
      approvedAmount: 8000,
      guarantorsCount: 1,
    },
    {
      id: 2,
      reference: 'DOS-2026-0148',
      beneficiary: 'Salma Gharbi',
      approvedAmount: 12000,
      guarantorsCount: 2,
    },
    {
      id: 3,
      reference: 'DOS-2026-0155',
      beneficiary: 'Nour Hamdi',
      approvedAmount: 10000,
      guarantorsCount: 1,
    },
  ]);

  readonly selectedDossierId = signal(1);

  readonly conventionNumber = signal('CONV-2026-0043');
  readonly generationDate = signal('02/06/2026');

  readonly generated = signal(false);
  readonly feedback = signal('');

  readonly selectedDossier = computed(() =>
    this.dossiers().find(
      (dossier) => dossier.id === this.selectedDossierId()
    ) ?? this.dossiers()[0]
  );

  readonly beneficiary = computed(
    () => this.selectedDossier().beneficiary
  );

  readonly showGenerateConfirmation = signal(false);

openGenerateConfirmation(): void {
  this.showGenerateConfirmation.set(true);
}

confirmGenerateConvention(): void {
  this.showGenerateConfirmation.set(false);
  this.generateConvention();
}

cancelGenerateConfirmation(): void {
  this.showGenerateConfirmation.set(false);
}



  readonly approvedAmount = computed(
    () => this.formatAmount(this.selectedDossier().approvedAmount) + ' DT'
  );

  readonly guarantors = computed(() => {
    const count = this.selectedDossier().guarantorsCount;
    return `${count} ${count > 1 ? 'garants' : 'garant'}`;
  });

  updateDossierValue(value: string): void {
  this.selectedDossierId.set(Number(value));
}

  updateDossier(event: Event): void {
    const id = Number((event.target as HTMLSelectElement).value);

    if (!this.dossiers().some((dossier) => dossier.id === id)) {
      return;
    }

    this.selectedDossierId.set(id);
    this.generated.set(false);
    this.feedback.set('');
  }

  formatAmount(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
      maximumFractionDigits: 0,
    }).format(amount);
  }

  generateConvention(): void {
  if (!this.selectedDossier()) {
    this.feedback.set('Veuillez sélectionner un dossier accordé.');
    return;
  }

  this.generated.set(true);
  this.feedback.set('La convention a été générée avec succès.');
}

  cancel(): void {
    this.selectedDossierId.set(1);
    this.generated.set(false);
    this.feedback.set('');
  }
}
