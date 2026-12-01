
import { Component, computed, signal } from '@angular/core';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { TableColumn } from '../../../../core/models/financing.model';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';



interface RecoveryAction {
  date: string;
  typeAction: string;
  echeance: string;
  fraisHuissier: number;
  statut: string;
  utilisateur: string;
}

@Component({
  selector: 'app-recovery-actions',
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
  templateUrl: './actions.html',
  styleUrl: './actions.css'
})
export class RecoveryActions {

  selectedDossier = signal('DOS-2026-0148 · Salma Gharbi');
  selectedEcheance = signal('N° 05 · 01/10/2026 · 200 DT');
  selectedTraite = signal('Aucune');
  selectedTypeAction = signal('Huissier');
  dateAction = signal('2026-10-16');
  fraisHuissier = signal('60');
  selectedStatut = signal('Planifiée');
  commentaireFr = signal('Intervention de l’huissier prévue après deux relances.');
  commentaireAr = signal('تدخل العدل المنفذ مبرمج بعد تذكيرين');

  dossierOptions = [
    'DOS-2026-0148 · Salma Gharbi',
    'DOS-2026-0139 · Mohamed Jebali',
    'DOS-2026-0151 · Ahmed Ben Ali'
  ];

  echeanceOptions = [
    'N° 05 · 01/10/2026 · 200 DT',
    'N° 06 · 01/11/2026 · 200 DT',
    'N° 07 · 01/12/2026 · 200 DT'
  ];

  traiteOptions = ['Aucune', 'Traité', 'Non traité'];

  typeActionOptions = [
    'SMS au bénéficiaire',
    'SMS au garant',
    'Huissier'
  ];

  statutOptions = [
    'Planifiée',
    'Effectuée',
    'Sans effet'
  ];

  actions = signal<RecoveryAction[]>([
    {
      date: '02/10/2026',
      typeAction: 'SMS au bénéficiaire',
      echeance: 'N° 05',
      fraisHuissier: 0,
      statut: 'Sans effet',
      utilisateur: 'Meriem Ben Amor'
    },
    {
      date: '09/10/2026',
      typeAction: 'SMS au garant',
      echeance: 'N° 05',
      fraisHuissier: 0,
      statut: 'Effectuée',
      utilisateur: 'Meriem Ben Amor'
    },
    {
      date: '16/10/2026',
      typeAction: 'Huissier',
      echeance: 'N° 05',
      fraisHuissier: 60,
      statut: 'Planifiée',
      utilisateur: 'Meriem Ben Amor'
    }
  ]);



  actionColumns: TableColumn[] = [
  { key: 'date', label: 'DATE' },
  { key: 'typeAction', label: 'TYPE D’ACTION' },
  { key: 'echeance', label: 'ÉCHÉANCE' },
  { key: 'fraisHuissier', label: 'FRAIS D’HUISSIER', type: 'amount' },
  { key: 'statut', label: 'STATUT', type: 'status' },
  { key: 'utilisateur', label: 'UTILISATEUR' }
];

  actionsDescription = computed(
    () => `${this.actions().length} actions sur l’échéance ${this.selectedEcheance().split(' · ')[0]}.`
  );

  onDossierChange(value: string): void {
    this.selectedDossier.set(value);
  }

  onEcheanceChange(value: string): void {
    this.selectedEcheance.set(value);
  }

  onTraiteChange(value: string): void {
    this.selectedTraite.set(value);
  }

  onTypeActionChange(value: string): void {
    this.selectedTypeAction.set(value);

    if (value !== 'Huissier') {
      this.fraisHuissier.set('0');
    }
  }

  onDateChange(value: string): void {
    this.dateAction.set(value);
  }
  
  // ========================================
// CONFIRMATION ENREGISTREMENT DE L'ACTION
// ========================================

readonly showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSaveAction(): void {
  this.showSaveConfirmation.set(false);
  this.saveAction();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

  onFraisChange(value: string): void {
    this.fraisHuissier.set(value);
  }

  onStatutChange(value: string): void {
    this.selectedStatut.set(value);
  }

  onCommentaireFrChange(value: string): void {
    this.commentaireFr.set(value);
  }

  onCommentaireArChange(value: string): void {
    this.commentaireAr.set(value);
  }

  saveAction(): void {
    if (!this.dateAction() || !this.selectedTypeAction()) {
      alert('Veuillez remplir les champs obligatoires.');
      return;
    }

    const dateParts = this.dateAction().split('-');
    const formattedDate = `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;

    const newAction: RecoveryAction = {
      date: formattedDate,
      typeAction: this.selectedTypeAction(),
      echeance: this.selectedEcheance().split(' · ')[0],
      fraisHuissier: Number(this.fraisHuissier()) || 0,
      statut: this.selectedStatut(),
      utilisateur: 'Meriem Ben Amor'
    };

    this.actions.update(actions => [...actions, newAction]);

    alert('Action enregistrée avec succès.');
  }

  cancel(): void {
    this.selectedTypeAction.set('Huissier');
    this.dateAction.set('');
    this.fraisHuissier.set('0');
    this.selectedStatut.set('Planifiée');
    this.commentaireFr.set('');
    this.commentaireAr.set('');
  }
}
