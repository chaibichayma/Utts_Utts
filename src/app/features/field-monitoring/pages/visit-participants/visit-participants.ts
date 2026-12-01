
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

interface VisitParticipant {
  id: number;
  participant: string;
  recommendationFR: string;
  recommendationAR: string;
}

@Component({
  selector: 'app-visit-participants',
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
  templateUrl: './visit-participants.html',
  styleUrl: './visit-participants.css',
})
export class VisitParticipants {

  constructor(private readonly router: Router) {}

  // ========================================
  // VISITES
  // ========================================

  readonly visitOptions = [
    '21/07/2026 · DOS-2026-0148',
    '28/09/2026 · DOS-2026-0139',
    '15/10/2026 · DOS-2026-0151',
  ];

  readonly selectedVisit = signal(
    '21/07/2026 · DOS-2026-0148'
  );

  // ========================================
  // PARTICIPANTS
  // ========================================

  readonly participantOptions = [
    'Meriem Ben Amor',
    'Samia Ferchichi',
    'Hatem Zribi',
    'Ahmed Ben Ali',
  ];

  readonly selectedParticipant = signal('Meriem Ben Amor');

  // ========================================
  // RECOMMANDATIONS
  // ========================================

  readonly recommendationFR = signal(
    'Prévoir une formation en gestion de stock.'
  );

  readonly recommendationAR = signal(
    'توقع تكوين في تصرف المخزون.'
  );

  // ========================================
  // COLONNES DU TABLEAU
  // ========================================

  readonly participantColumns: TableColumn[] = [
    {
      key: 'participant',
      label: 'PARTICIPANT',
      width: '33%',
      sortable: false,
    },
    {
      key: 'recommendationFR',
      label: 'RECOMMANDATION · FR',
      width: '33%',
      sortable: false,
    },
    {
      key: 'recommendationAR',
      label: 'RECOMMANDATION · AR',
      width: '34%',
      sortable: false,
    },
  ];

  // ========================================
  // DONNÉES INITIALES
  // ========================================

  readonly participants = signal<VisitParticipant[]>([
    {
      id: 1,
      participant: 'Meriem Ben Amor',
      recommendationFR: 'Prévoir une formation en gestion de stock.',
      recommendationAR: 'توقع تكوين في تصرف المخزون.',
    },
    {
      id: 2,
      participant: 'Samia Ferchichi',
      recommendationFR: 'Maintenir le rythme de production.',
      recommendationAR: 'المحافظة على نسق الإنتاج.',
    },
  ]);

  // ========================================
  // DONNÉES DU TABLEAU
  // ========================================

  readonly tableRows = computed(() =>
    this.participants().map(item => ({
      ...item,
    }))
  );

  readonly participantCount = computed(() =>
    `${this.participants().length} participants.`
  );

  readonly tableTitle = computed(() =>
    `Participants de la visite du ${this.selectedVisit().split(' · ')[0]}`
  );

  // ========================================
  // MODIFICATION DES CHAMPS
  // ========================================

  onVisitChange(value: string): void {
    this.selectedVisit.set(value);
  }

  onParticipantChange(value: string): void {
    this.selectedParticipant.set(value);
  }

  onRecommendationFRChange(value: string): void {
    this.recommendationFR.set(value);
  }

  onRecommendationARChange(value: string): void {
    this.recommendationAR.set(value);
  }

  readonly showAddConfirmation = signal(false);

openAddConfirmation(): void {
  this.showAddConfirmation.set(true);
}

confirmAddParticipant(): void {
  this.showAddConfirmation.set(false);
  this.addParticipant();
}

cancelAddConfirmation(): void {
  this.showAddConfirmation.set(false);
}

  // ========================================
  // AJOUTER UN PARTICIPANT
  // ========================================

  addParticipant(): void {
    const participant = this.selectedParticipant().trim();

    if (
      !participant ||
      !this.recommendationFR().trim() ||
      !this.recommendationAR().trim()
    ) {
      alert('Veuillez remplir tous les champs.');
      return;
    }

    const alreadyExists = this.participants().some(
      item => item.participant === participant
    );

    if (alreadyExists) {
      alert('Ce participant figure déjà dans la liste.');
      return;
    }

    const newParticipant: VisitParticipant = {
      id: Math.max(0, ...this.participants().map(item => item.id)) + 1,
      participant,
      recommendationFR: this.recommendationFR().trim(),
      recommendationAR: this.recommendationAR().trim(),
    };

    this.participants.update(items => [
      ...items,
      newParticipant,
    ]);

    alert('Le participant a été ajouté avec succès.');
  }

  // ========================================
  // ANNULER
  // ========================================

  cancel(): void {
    this.router.navigateByUrl('/field-monitoring/history');
  }
}
