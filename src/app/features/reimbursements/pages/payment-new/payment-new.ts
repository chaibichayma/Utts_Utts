
import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { TableColumn } from '../../../../core/models/financing.model';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface Payment {
  id: number;
  date: string;
  echeance: string;
  montant: string;
  mode: string;
  reference: string;
  type: string;
}

@Component({
  selector: 'app-payment-new',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    SummaryHeader,
    SelectField,
    FormField,
    DataTable,
    AppButton,
    ConfirmationDialog,
  ],
  templateUrl: './payment-new.html',
  styleUrl: './payment-new.css',
})
export class PaymentNew {

  constructor(private readonly router: Router) {}

  // ========================================
  // DOSSIER
  // ========================================

  readonly dossierOptions = [
    'DOS-2026-0148 · Salma Gharbi',
    'DOS-2026-0139 · Mohamed Jebali',
    'DOS-2026-0151 · Meriem Ben Amor',
  ];

  readonly selectedDossier = signal(
    'DOS-2026-0148 · Salma Gharbi'
  );

  // ========================================
  // ÉCHÉANCES
  // ========================================

  readonly echeanceOptions = [
    'N° 04 · 01/09/2026 · reste 80 DT',
    'N° 05 · 01/10/2026 · reste 200 DT',
    'N° 06 · 01/11/2026 · reste 200 DT',
  ];

  readonly selectedEcheance = signal(
    'N° 04 · 01/09/2026 · reste 80 DT'
  );

  // ========================================
  // TRAITES
  // ========================================

  readonly traiteOptions = [
    'Aucune',
    'Traite N° 04',
    'Traite N° 05',
    'Traite N° 06',
  ];

  readonly selectedTraite = signal('Aucune');

  // ========================================
  // TYPE DE REMBOURSEMENT
  // ========================================

  readonly remboursementOptions = [
    'Total',
    'Partiel',
  ];

  readonly selectedRemboursement = signal('Total');

  // ========================================
  // MODE DE PAIEMENT
  // ========================================

  readonly paymentModes = [
    'Espèces',
    'Chèque',
    'Virement',
    'Traite',
  ];

  readonly selectedMode = signal('Virement');

  // ========================================
  // CHAMPS DU PAIEMENT
  // ========================================

  readonly montant = signal('80');
  readonly datePaiement = signal('2026-10-24');
  readonly reference = signal('VIR-2026-10-4471');

  // ========================================
  // MODIFICATION DES CHAMPS
  // ========================================

  onDossierChange(value: string): void {
    this.selectedDossier.set(value);
  }

  onEcheanceChange(value: string): void {
    this.selectedEcheance.set(value);
  }

  onTraiteChange(value: string): void {
    this.selectedTraite.set(value);
  }

  onMontantChange(value: string): void {
    this.montant.set(value);
  }

  onDateChange(value: string): void {
    this.datePaiement.set(value);
  }

  onRemboursementChange(value: string): void {
    this.selectedRemboursement.set(value);
  }

  onModeChange(value: string): void {
    this.selectedMode.set(value);
  }

  onReferenceChange(value: string): void {
    this.reference.set(value);
  }

  // ========================================
  // COLONNES DU TABLEAU
  // ========================================

  readonly paymentColumns: TableColumn[] = [
    {
      key: 'date',
      label: 'DATE',
      width: '16%',
      sortable: false,
    },
    {
      key: 'echeance',
      label: 'ÉCHÉANCE',
      width: '16%',
      sortable: false,
    },
    {
      key: 'montant',
      label: 'MONTANT',
      width: '16%',
      sortable: false,
    },
    {
      key: 'mode',
      label: 'MODE',
      width: '17%',
      sortable: false,
    },
    {
      key: 'reference',
      label: 'RÉFÉRENCE',
      width: '19%',
      sortable: false,
    },
    {
      key: 'type',
      label: 'TYPE',
      width: '16%',
      sortable: false,
    },
  ];

  // ========================================
  // DONNÉES INITIALES
  // ========================================

  readonly payments = signal<Payment[]>([
    {
      id: 1,
      date: '03/06/2026',
      echeance: 'N° 01',
      montant: '200 DT',
      mode: 'Espèces',
      reference: 'REC-0412',
      type: 'Total',
    },
    {
      id: 2,
      date: '02/07/2026',
      echeance: 'N° 02',
      montant: '200 DT',
      mode: 'Virement',
      reference: 'VIR-2026-07-1180',
      type: 'Total',
    },
    {
      id: 3,
      date: '04/08/2026',
      echeance: 'N° 03',
      montant: '200 DT',
      mode: 'Virement',
      reference: 'VIR-2026-08-2203',
      type: 'Total',
    },
    {
      id: 4,
      date: '12/09/2026',
      echeance: 'N° 04',
      montant: '120 DT',
      mode: 'Chèque',
      reference: 'CHQ-0057731',
      type: 'Partiel',
    },
  ]);

  readonly tableRows = computed(() =>
    this.payments().map(payment => ({ ...payment }))
  );

  readonly paymentCount = computed(() =>
    `${this.payments().length} paiements.`
  );

  readonly tableTitle = computed(() =>
    `Derniers paiements du dossier ${
      this.selectedDossier().split(' · ')[0]
    }`
  );

  readonly showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSavePayment(): void {
  this.showSaveConfirmation.set(false);
  this.savePayment();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

  // ========================================
  // ENREGISTRER LE PAIEMENT
  // ========================================

  savePayment(): void {
    if (
      !this.montant().trim() ||
      Number(this.montant()) <= 0 ||
      !this.datePaiement() ||
      !this.reference().trim()
    ) {
      alert('Veuillez vérifier les informations du paiement.');
      return;
    }

    const formattedDate = this.datePaiement()
      .split('-')
      .reverse()
      .join('/');

    const newPayment: Payment = {
      id: Math.max(
        0,
        ...this.payments().map(payment => payment.id)
      ) + 1,

      date: formattedDate,

      echeance: this.selectedEcheance().split(' · ')[0],

      montant:
        `${Number(this.montant()).toLocaleString('fr-FR')} DT`,

      mode: this.selectedMode(),

      reference: this.reference().trim(),

      type: this.selectedRemboursement(),
    };

    this.payments.update(items => [
      newPayment,
      ...items,
    ]);

    alert('Le paiement a été enregistré avec succès.');
  }

  // ========================================
  // ANNULER
  // ========================================

  cancel(): void {
    this.router.navigateByUrl('/reimbursements/schedules');
  }
}
