
import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { TableColumn } from '../../../../core/models/financing.model';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface ModificationRequest {
  id: number;
  date: string;
  dossier: string;
  demandeur: string;
  champ: string;
  avant: string;
  apres: string;
  status: string;
}

@Component({
  selector: 'app-modification-requests',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    SummaryHeader,
    SelectField,
    ReadonlyField,
    DataTable,
    AppButton,
    ConfirmationDialog,
  ],
  templateUrl: './modification-requests.html',
  styleUrl: './modification-requests.css',
})
export class ModificationRequests {

  constructor(private readonly router: Router) {}

  // DEMANDES DE MODIFICATION

  readonly requests = signal<ModificationRequest[]>([
    {
      id: 1,
      date: '02/06/2026',
      dossier: 'DOS-2026-0148',
      demandeur: 'Meriem Ben Amor',
      champ: 'Téléphone',
      avant: '+216 98 123 456',
      apres: '+216 98 777 123',
      status: 'En attente',
    },
    {
      id: 2,
      date: '01/06/2026',
      dossier: 'DOS-2026-0139',
      demandeur: 'Samia Ferchichi',
      champ: 'Adresse',
      avant: '5 rue Hédi Chaker',
      apres: '7 rue Hédi Chaker',
      status: 'En attente',
    },
    {
      id: 3,
      date: '29/05/2026',
      dossier: 'DOS-2026-0151',
      demandeur: 'Meriem Ben Amor',
      champ: "Secteur d'activité",
      avant: 'Services',
      apres: 'Artisanat',
      status: 'En attente',
    },
  ]);

  readonly selectedRequestId = signal('1');
  readonly selectedDecision = signal('Valider');

  readonly decisionOptions = [
    'Valider',
    'Refuser',
  ];

  readonly selectedRequest = computed(() =>
    this.requests().find(
      request => request.id.toString() === this.selectedRequestId()
    ) ?? null
  );

  readonly requestOptions = computed(() =>
    this.requests().map(request =>
      `${request.date} · ${request.dossier} · ${request.champ}`
    )
  );

  readonly selectedRequestLabel = computed(() => {
    const request = this.selectedRequest();

    return request
      ? `${request.date} · ${request.dossier} · ${request.champ}`
      : '';
  });

  // COLONNES DU TABLEAU

  readonly columns: TableColumn[] = [
    { key: 'date', label: 'DATE', width: '12%' },
    { key: 'dossier', label: 'DOSSIER', width: '13%' },
    { key: 'demandeur', label: 'DEMANDEUR', width: '13%' },
    { key: 'champ', label: 'CHAMP', width: '13%' },
    { key: 'avant', label: 'AVANT', width: '13%' },
    { key: 'apres', label: 'APRÈS', width: '13%' },
    { key: 'status', label: 'STATUT', width: '13%' },
    { key: 'dateTraitement', label: 'Date de traitement', width: '10%' },
  ];

  // DONNÉES DU TABLEAU

  readonly tableRows = computed(() =>
    this.requests().map(request => ({
      ...request,
      dateTraitement: '—',
    }))
  );
  readonly showDecisionConfirmation = signal(false);

openDecisionConfirmation(): void {
  this.showDecisionConfirmation.set(true);
}

confirmSaveDecision(): void {
  this.showDecisionConfirmation.set(false);
  this.saveDecision();
}

cancelDecisionConfirmation(): void {
  this.showDecisionConfirmation.set(false);
}
  // CHANGEMENT DE DEMANDE

  onRequestChange(value: string): void {
    const request = this.requests().find(
      item =>
        `${item.date} · ${item.dossier} · ${item.champ}` === value
    );

    if (request) {
      this.selectedRequestId.set(request.id.toString());
    }
  }

  onDecisionChange(value: string): void {
    this.selectedDecision.set(value);
  }

  // ACTIONS

  cancel(): void {
    this.router.navigateByUrl('/validation');
  }

  saveDecision(): void {
    const request = this.selectedRequest();

    if (!request) {
      return;
    }

    if (this.selectedDecision() === 'Valider') {
      this.requests.update(items =>
        items.filter(item => item.id !== request.id)
      );
    } else {
      this.requests.update(items =>
        items.map(item =>
          item.id === request.id
            ? { ...item, status: 'Refusé' }
            : item
        )
      );
    }

    this.selectedRequestId.set(
      this.requests()[0]?.id.toString() ?? ''
    );

    alert(
      `Décision "${this.selectedDecision()}" enregistrée.`
    );
  }
}
