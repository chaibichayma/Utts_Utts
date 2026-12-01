
import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { TableColumn } from '../../../../core/models/financing.model';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface ForeignDonation {
  id: number;
  organisme: string;
  montant: number;
  date: string;
  dossier: string;
}

@Component({
  selector: 'app-foreign-donations',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    DataTable,
    AppButton,
    SelectField,
    FormField,
    SummaryHeader,
    ConfirmationDialog,
  ],
  templateUrl: './foreign-donations.html',
  styleUrl: './foreign-donations.css',
})
export class ForeignDonations {

  constructor(private readonly router: Router) {}

  // ========================================
  // DOSSIERS
  // ========================================

  readonly dossierOptions = [
    'DOS-2026-0148 · Salma Gharbi',
    'DOS-2026-0139 · Mohamed Jebali',
    'DOS-2026-0151 · Ahmed Ben Ali',
  ];

  readonly selectedDossier = signal(
    'DOS-2026-0148 · Salma Gharbi'
  );

  onDossierChange(value: string): void {
    this.selectedDossier.set(value);
  }

  // ========================================
  // FORMULAIRE DU DON
  // ========================================

  readonly organismes = [
    'Coopération allemande (GIZ)',
    'Fondation Hanns Seidel',
    'Union européenne',
    'Autre organisme',
  ];

  readonly selectedOrganisme = signal(
    'Coopération allemande (GIZ)'
  );

  readonly montant = signal('5000');
  readonly dateDon = signal('2026-03-12');

  onOrganismeChange(value: string): void {
    this.selectedOrganisme.set(value);
  }

  onMontantChange(value: string): void {
    this.montant.set(value);
  }

  onDateChange(value: string): void {
    this.dateDon.set(value);
  }

  // ========================================
  // DONNÉES DES DONS
  // ========================================

  readonly donations = signal<ForeignDonation[]>([
    {
      id: 1,
      dossier: 'DOS-2026-0148',
      organisme: 'Coopération allemande (GIZ)',
      montant: 5000,
      date: '12/03/2026',
    },
    {
      id: 2,
      dossier: 'DOS-2026-0148',
      organisme: 'Fondation Hanns Seidel',
      montant: 2500,
      date: '04/06/2026',
    },
  ]);

  readonly dossierDonations = computed(() =>
    this.donations().filter(
      donation =>
        donation.dossier ===
        this.selectedDossier().split(' · ')[0]
    )
  );

  // ========================================
// CONFIRMATION ENREGISTREMENT DU DON
// ========================================

readonly showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSaveDonation(): void {
  this.showSaveConfirmation.set(false);
  this.saveDonation();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

  readonly totalDonations = computed(() =>
    this.dossierDonations().reduce(
      (total, donation) => total + donation.montant,
      0
    )
  );

  readonly donationsDescription = computed(() =>
    `${this.dossierDonations().length} dons · ${
      this.totalDonations().toLocaleString('fr-FR')
    } DT.`
  );

  // ========================================
  // COLONNES DU TABLEAU
  // ========================================

  readonly donationColumns: TableColumn[] = [
    {
      key: 'organisme',
      label: 'ORGANISME',
      width: '33%',
      sortable: false,
    },
    {
      key: 'montant',
      label: 'MONTANT',
      type: 'amount',
      width: '33%',
      sortable: false,
    },
    {
      key: 'date',
      label: 'DATE DU DON',
      width: '34%',
      sortable: false,
    },
  ];

  // ========================================
  // LIGNES DU TABLEAU
  // ========================================

  readonly donationRows = computed(() =>
    this.dossierDonations().map(donation => ({
      ...donation,
      montant: donation.montant,
    }))
  );

  // ========================================
  // ENREGISTRER UN DON
  // ========================================

  saveDonation(): void {
    const amount = Number(this.montant());

    if (
      !this.selectedDossier() ||
      !this.selectedOrganisme() ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      !this.dateDon()
    ) {
      alert('Veuillez renseigner correctement tous les champs.');
      return;
    }

    const dossierReference =
      this.selectedDossier().split(' · ')[0];

    const [year, month, day] = this.dateDon().split('-');

    const newDonation: ForeignDonation = {
      id: Date.now(),
      dossier: dossierReference,
      organisme: this.selectedOrganisme(),
      montant: amount,
      date: `${day}/${month}/${year}`,
    };

    this.donations.update(items => [
      ...items,
      newDonation,
    ]);

    this.montant.set('');
    this.dateDon.set('');

    alert('Le don a été enregistré avec succès.');
  }

  // ========================================
  // ANNULER
  // ========================================

  cancel(): void {
    this.router.navigateByUrl('/reimbursements/schedules');
  }
}
