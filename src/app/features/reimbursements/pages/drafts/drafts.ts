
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

interface Installment {
  id: number;
  numero: string;
  dateRegularisation: string;
  montant: string;
  statut: string;
}

@Component({
  selector: 'app-drafts',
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
  templateUrl: './drafts.html',
  styleUrl: './drafts.css',
})
export class Drafts {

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
  // FORMULAIRE DE LA TRAITE
  // ========================================

  readonly numero = signal('04');
  readonly dateRegularisation = signal('2026-09-01');
  readonly montant = signal('200');
  readonly statut = signal('Non payée');

  readonly statusOptions = [
    'Payée',
    'Non payée',
    'À régler',
  ];

  onDossierChange(value: string): void {
    this.selectedDossier.set(value);
  }

  onNumeroChange(value: string): void {
    this.numero.set(value);
  }

  onDateChange(value: string): void {
    this.dateRegularisation.set(value);
  }

  onMontantChange(value: string): void {
    this.montant.set(value);
  }

  onStatutChange(value: string): void {
    this.statut.set(value);
  }

  // ========================================
  // COLONNES DU TABLEAU
  // ========================================

  readonly installmentColumns: TableColumn[] = [
    {
      key: 'numero',
      label: 'N°',
      width: '25%',
      sortable: false,
    },
    {
      key: 'dateRegularisation',
      label: 'DATE DE RÉGULARISATION',
      width: '25%',
      sortable: false,
    },
    {
      key: 'montant',
      label: 'MONTANT',
      width: '25%',
      sortable: false,
    },
    {
      key: 'statut',
      label: 'STATUT',
      width: '25%',
      type: 'status',
      sortable: false,
    },
  ];

  // ========================================
  // DONNÉES INITIALES
  // ========================================

  readonly installments = signal<Installment[]>([
    {
      id: 1,
      numero: '01',
      dateRegularisation: '01/06/2026',
      montant: '200 DT',
      statut: 'Payée',
    },
    {
      id: 2,
      numero: '02',
      dateRegularisation: '01/07/2026',
      montant: '200 DT',
      statut: 'Payée',
    },
    {
      id: 3,
      numero: '03',
      dateRegularisation: '01/08/2026',
      montant: '200 DT',
      statut: 'Payée',
    },
    {
      id: 4,
      numero: '04',
      dateRegularisation: '01/09/2026',
      montant: '200 DT',
      statut: 'Non payée',
    },
    {
      id: 5,
      numero: '05',
      dateRegularisation: '01/10/2026',
      montant: '200 DT',
      statut: 'À régler',
    },
  ]);

  readonly tableRows = computed(() =>
    this.installments().map(item => ({ ...item }))
  );

  readonly installmentCount = computed(() =>
    `${this.installments().length} traites · ${
      this.installments().filter(item => item.statut === 'Payée').length
    } payées.`
  );

  readonly tableTitle = computed(() =>
    `Traites du dossier ${this.selectedDossier().split(' · ')[0]}`
  );

  // ========================================
  // ENREGISTRER LA TRAITE
  // ========================================

  saveInstallment(): void {
    if (
      !this.numero().trim() ||
      !this.dateRegularisation() ||
      !this.montant().trim() ||
      Number(this.montant()) <= 0
    ) {
      alert('Veuillez vérifier les informations de la traite.');
      return;
    }

    const formattedDate = this.dateRegularisation()
      .split('-')
      .reverse()
      .join('/');

    const newInstallment: Installment = {
      id: Math.max(0, ...this.installments().map(item => item.id)) + 1,
      numero: this.numero().trim().padStart(2, '0'),
      dateRegularisation: formattedDate,
      montant: `${Number(this.montant()).toLocaleString('fr-FR')} DT`,
      statut: this.statut(),
    };

    this.installments.update(items => [
      ...items,
      newInstallment,
    ]);

    alert('La traite a été enregistrée avec succès.');

    this.numero.set(
      String(Number(this.numero()) + 1).padStart(2, '0')
    );
  }

  readonly showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSaveInstallment(): void {
  this.showSaveConfirmation.set(false);
  this.saveInstallment();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

  // ========================================
  // ANNULER
  // ========================================

  cancel(): void {
    this.router.navigateByUrl('/reimbursements/schedules');
  }
}
