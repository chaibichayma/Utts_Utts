
import { Component, computed, signal } from '@angular/core';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { InfoAlert } from '../../../../shared/components/info-alert/info-alert';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface LitigationRecord {
  dossier: string;
  beneficiaire: string;
  datePassage: string;
  montantTotal: number;
  modePaiement: string;
  statut: string;
}

@Component({
  selector: 'app-litigation',
  standalone: true,
  imports: [
    PageHeader,
    InfoAlert,
    AppCard,
    SummaryHeader,
    SelectField,
    ReadonlyField,
    FormField,
    DataTable,
    AppButton,
    ConfirmationDialog,
  ],
  templateUrl: './litigation.html',
  styleUrl: './litigation.css'
})
export class Litigation {

  // DOSSIER
  selectedDossier = signal('DOS-2025-0034 · Mohamed Jebali');

  dossierOptions = [
    'DOS-2025-0034 · Mohamed Jebali',
    'DOS-2023-0112 · Fatma Trabelsi',
    'DOS-2022-0077 · Sana Ayari',
    'DOS-2026-0148 · Salma Gharbi'
  ];

  // DATE
  datePassage = signal('2026-11-02');

  // MONTANTS
  montantFinancement = signal(9600);
  fraisRecouvrement = signal('180');
  fraisLitige = signal('320');

  montantTotal = computed(() =>
    this.montantFinancement()
    + (Number(this.fraisRecouvrement()) || 0)
    + (Number(this.fraisLitige()) || 0)
  );

  // MODE DE PAIEMENT
  selectedModePaiement = signal('Échelonné');

  modePaiementOptions = [
    'Échelonné',
    'Total'
  ];

  // STATUT
  selectedStatut = signal('Ouvert');

  statutOptions = [
    'Ouvert',
    'En règlement',
    'Réglé'
  ];

  // HISTORIQUE
  litigationRecords = signal<LitigationRecord[]>([
    {
      dossier: 'DOS-2025-0034',
      beneficiaire: 'Mohamed Jebali',
      datePassage: '02/11/2026',
      montantTotal: 10100,
      modePaiement: 'Échelonné',
      statut: 'Ouvert'
    },
    {
      dossier: 'DOS-2023-0112',
      beneficiaire: 'Fatma Trabelsi',
      datePassage: '14/03/2026',
      montantTotal: 6450,
      modePaiement: 'Échelonné',
      statut: 'En règlement'
    },
    {
      dossier: 'DOS-2022-0077',
      beneficiaire: 'Sana Ayari',
      datePassage: '20/11/2025',
      montantTotal: 4200,
      modePaiement: 'Total',
      statut: 'Réglé'
    }
  ]);

  litigationColumns = [
    { key: 'dossier', label: 'DOSSIER' },
    { key: 'beneficiaire', label: 'BÉNÉFICIAIRE' },
    { key: 'datePassage', label: 'DATE DE PASSAGE' },
    { key: 'montantTotal', label: 'MONTANT TOTAL', type: 'amount' as const },
    { key: 'modePaiement', label: 'MODE DE PAIEMENT' },
    { key: 'statut', label: 'STATUT', type: 'status' as const }
  ];

  litigationDescription = computed(
    () => `${this.litigationRecords().length} contentieux.`
  );

  litigationRows = computed(() =>
    this.litigationRecords().map(record => ({
      dossier: record.dossier,
      beneficiaire: record.beneficiaire,
      datePassage: record.datePassage,
      montantTotal: record.montantTotal,
      modePaiement: record.modePaiement,
      statut: record.statut
    }))
  );

  // ÉVÉNEMENTS
  onDossierChange(value: string): void {
    this.selectedDossier.set(value);

    const dossier = value.split(' · ')[0];

    const amounts: Record<string, number> = {
      'DOS-2025-0034': 9600,
      'DOS-2023-0112': 5950,
      'DOS-2022-0077': 3800,
      'DOS-2026-0148': 8500
    };

    this.montantFinancement.set(amounts[dossier] ?? 0);
  }

  onDateChange(value: string): void {
    this.datePassage.set(value);
  }

  onFraisRecouvrementChange(value: string): void {
    this.fraisRecouvrement.set(value);
  }

  onFraisLitigeChange(value: string): void {
    this.fraisLitige.set(value);
  }

  onModePaiementChange(value: string): void {
    this.selectedModePaiement.set(value);
  }

  onStatutChange(value: string): void {
    this.selectedStatut.set(value);
  }
  
  // ========================================
// CONFIRMATION ENREGISTREMENT CONTENTIEUX
// ========================================

readonly showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSaveLitigation(): void {
  this.showSaveConfirmation.set(false);
  this.saveLitigation();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

  // ENREGISTRER
  saveLitigation(): void {
    if (!this.datePassage() || !this.selectedDossier()) {
      alert('Veuillez remplir les champs obligatoires.');
      return;
    }

    const dossierParts = this.selectedDossier().split(' · ');
    const dossier = dossierParts[0];
    const beneficiaire = dossierParts[1] ?? '';

    const [year, month, day] = this.datePassage().split('-');
    const formattedDate = `${day}/${month}/${year}`;

    const newRecord: LitigationRecord = {
      dossier,
      beneficiaire,
      datePassage: formattedDate,
      montantTotal: this.montantTotal(),
      modePaiement: this.selectedModePaiement(),
      statut: this.selectedStatut()
    };

    this.litigationRecords.update(records => [
      newRecord,
      ...records
    ]);

    alert('Contentieux enregistré avec succès.');
  }

  // ANNULER
  cancel(): void {
    this.selectedDossier.set('DOS-2025-0034 · Mohamed Jebali');
    this.datePassage.set('2026-11-02');
    this.fraisRecouvrement.set('180');
    this.fraisLitige.set('320');
    this.selectedModePaiement.set('Échelonné');
    this.selectedStatut.set('Ouvert');
    this.montantFinancement.set(9600);
  }
}
