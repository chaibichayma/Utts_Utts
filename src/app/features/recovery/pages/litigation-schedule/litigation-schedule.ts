
import { Component, computed, signal } from '@angular/core';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface LitigationInstallment {
  numero: string;
  dateEcheance: string;
  montantDu: number;
  fraisHuissier: number;
  montantPaye: number;
  statut: string;
}

@Component({
  selector: 'app-litigation-schedule',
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
  templateUrl: './litigation-schedule.html',
  styleUrl: './litigation-schedule.css'
})
export class LitigationSchedule {

  // CONTENTIEUX
  selectedLitigation = signal('DOS-2025-0034 · 10 100 DT');

  litigationOptions = [
    'DOS-2025-0034 · 10 100 DT',
    'DOS-2023-0112 · 6 450 DT',
    'DOS-2022-0077 · 4 200 DT'
  ];

  // FORMULAIRE
  numero = signal('1');
  dateEcheance = signal('2026-12-15');
  montantDu = signal('1010');
  fraisHuissier = signal('0');
  montantPaye = signal('0');
  selectedStatut = signal('À venir');

  statutOptions = [
    'À venir',
    'Partiellement payé',
    'Payé',
    'En retard'
  ];

  // ÉCHÉANCIER
  installments = signal<LitigationInstallment[]>([
    {
      numero: '01',
      dateEcheance: '15/12/2026',
      montantDu: 1010,
      fraisHuissier: 0,
      montantPaye: 0,
      statut: 'À venir'
    },
    {
      numero: '02',
      dateEcheance: '15/01/2027',
      montantDu: 1010,
      fraisHuissier: 0,
      montantPaye: 0,
      statut: 'À venir'
    },
    {
      numero: '03',
      dateEcheance: '15/02/2027',
      montantDu: 1010,
      fraisHuissier: 0,
      montantPaye: 0,
      statut: 'À venir'
    },
    {
      numero: '04',
      dateEcheance: '15/03/2027',
      montantDu: 1010,
      fraisHuissier: 0,
      montantPaye: 0,
      statut: 'À venir'
    },
    {
      numero: '05',
      dateEcheance: '15/04/2027',
      montantDu: 1010,
      fraisHuissier: 0,
      montantPaye: 0,
      statut: 'À venir'
    },
    {
      numero: '06',
      dateEcheance: '15/05/2027',
      montantDu: 1010,
      fraisHuissier: 0,
      montantPaye: 0,
      statut: 'À venir'
    },
    {
      numero: '07',
      dateEcheance: '15/06/2027',
      montantDu: 1010,
      fraisHuissier: 0,
      montantPaye: 0,
      statut: 'À venir'
    },
    {
      numero: '08',
      dateEcheance: '15/07/2027',
      montantDu: 1010,
      fraisHuissier: 0,
      montantPaye: 0,
      statut: 'À venir'
    },
    {
      numero: '09',
      dateEcheance: '15/08/2027',
      montantDu: 1010,
      fraisHuissier: 0,
      montantPaye: 0,
      statut: 'À venir'
    },
    {
      numero: '10',
      dateEcheance: '15/09/2027',
      montantDu: 1010,
      fraisHuissier: 0,
      montantPaye: 0,
      statut: 'À venir'
    }
  ]);

  // COLONNES DU TABLEAU
  installmentColumns = [
    { key: 'numero', label: 'N°' },
    { key: 'dateEcheance', label: 'DATE D’ÉCHÉANCE' },
    { key: 'montantDu', label: 'MONTANT DÛ', type: 'amount' as const },
    { key: 'fraisHuissier', label: 'FRAIS D’HUISSIER', type: 'amount' as const },
    { key: 'montantPaye', label: 'MONTANT PAYÉ', type: 'amount' as const },
    { key: 'statut', label: 'STATUT', type: 'status' as const }
  ];

  // DESCRIPTIONS
  
  scheduleDescription = computed(() => {
  const count = this.installments().length;
  const amount = this.installments()[0]?.montantDu ?? 0;

  return `${count} échéances de ${amount.toLocaleString('fr-FR')} DT.`;
});

  installmentRows = computed(() =>
    this.installments().map(item => ({
      numero: item.numero,
      dateEcheance: item.dateEcheance,
      montantDu: item.montantDu,
      fraisHuissier: item.fraisHuissier,
      montantPaye: item.montantPaye,
      statut: item.statut
    }))
  );

  // ÉVÉNEMENTS
  onLitigationChange(value: string): void {
    this.selectedLitigation.set(value);
  }

  onNumeroChange(value: string): void {
    this.numero.set(value);
  }

  onDateChange(value: string): void {
    this.dateEcheance.set(value);
  }

  onMontantChange(value: string): void {
    this.montantDu.set(value);
  }

  onFraisChange(value: string): void {
    this.fraisHuissier.set(value);
  }

  onMontantPayeChange(value: string): void {
    this.montantPaye.set(value);
  }

  onStatutChange(value: string): void {
    this.selectedStatut.set(value);
  }

  // ========================================
// CONFIRMATION AJOUT ÉCHÉANCE
// ========================================

readonly showAddConfirmation = signal(false);

openAddConfirmation(): void {
  this.showAddConfirmation.set(true);
}

confirmAddInstallment(): void {
  this.showAddConfirmation.set(false);
  this.addInstallment();
}

cancelAddConfirmation(): void {
  this.showAddConfirmation.set(false);
}

  // AJOUTER UNE ÉCHÉANCE
  addInstallment(): void {
    if (
      !this.numero() ||
      !this.dateEcheance() ||
      !this.montantDu()
    ) {
      alert('Veuillez remplir les champs obligatoires.');
      return;
    }

    const [year, month, day] = this.dateEcheance().split('-');

    const formattedDate = `${day}/${month}/${year}`;

    const newInstallment: LitigationInstallment = {
      numero: this.numero().padStart(2, '0'),
      dateEcheance: formattedDate,
      montantDu: Number(this.montantDu()) || 0,
      fraisHuissier: Number(this.fraisHuissier()) || 0,
      montantPaye: Number(this.montantPaye()) || 0,
      statut: this.selectedStatut()
    };

    this.installments.update(items => [
      ...items,
      newInstallment
    ]);

    this.numero.set(
      String(Number(this.numero()) + 1)
    );

    this.dateEcheance.set('');
    this.montantDu.set('1010');
    this.fraisHuissier.set('0');
    this.montantPaye.set('0');
    this.selectedStatut.set('À venir');

    alert('Échéance ajoutée avec succès.');
  }

  // ANNULER
  cancel(): void {
    this.numero.set('1');
    this.dateEcheance.set('2026-12-15');
    this.montantDu.set('1010');
    this.fraisHuissier.set('0');
    this.montantPaye.set('0');
    this.selectedStatut.set('À venir');
  }
}
