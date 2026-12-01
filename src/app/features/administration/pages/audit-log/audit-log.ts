
import { Component, computed, signal } from '@angular/core';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { AppButton } from '../../../../shared/components/app-button/app-button';

import { TableColumn } from '../../../../core/models/financing.model';

interface AuditAction {
  date: string;
  user: string;
  actionType: string;
  entity: string;
  reference: string;
  ip: string;
  details: string;
}

@Component({
  selector: 'app-audit-log',
  standalone: true,
  imports: [
    PageHeader,
    SummaryHeader,
    AppCard,
    SelectField,
    FormField,
    DataTable,
    ReadonlyField,
    AppButton
  ],
  templateUrl: './audit-log.html',
  styleUrl: './audit-log.css'
})
export class AuditLog {

  // =====================================
  // FILTRES
  // =====================================

  readonly selectedUser = signal('Tous les utilisateurs');
  readonly selectedActionType = signal('Toutes les actions');
  readonly selectedEntity = signal('Toutes les entités');
  readonly selectedMonth = signal('Octobre 2026');

  readonly userOptions = [
    'Tous les utilisateurs',
    'm.benamor',
    'h.zribi',
    'n.cherif'
  ];

  readonly actionTypeOptions = [
    'Toutes les actions',
    'Connexion',
    'Création',
    'Modification',
    'Validation',
    'Suppression'
  ];

  readonly entityOptions = [
    'Toutes les entités',
    'Session',
    'Paiement',
    'Dossier',
    'Utilisateur',
    'Document'
  ];

  readonly monthOptions = [
    'Tous les mois',
    'Octobre 2026',
    'Novembre 2026',
    'Décembre 2026'
  ];

  // Correspondance entre les mois et le format des dates
  private readonly monthMap: Record<string, string> = {
    'Octobre 2026': '/10/2026',
    'Novembre 2026': '/11/2026',
    'Décembre 2026': '/12/2026'
  };

  // =====================================
  // ACTIONS ENREGISTRÉES
  // =====================================

  readonly actions = signal<AuditAction[]>([
    {
      date: '25/10/2026 08:41',
      user: 'm.benamor',
      actionType: 'Connexion',
      entity: 'Session',
      reference: '—',
      ip: '10.2.14.37',
      details: 'Connexion réussie à la plateforme.'
    },
    {
      date: '24/10/2026 15:08',
      user: 'm.benamor',
      actionType: 'Création',
      entity: 'Paiement',
      reference: '412',
      ip: '10.2.14.37',
      details: 'Création du paiement numéro 412.'
    },
    {
      date: '23/10/2026 11:52',
      user: 'h.zribi',
      actionType: 'Modification',
      entity: 'Dossier',
      reference: '148',
      ip: '10.2.8.12',
      details: 'Téléphone du bénéficiaire modifié : +216 98 123 456 → +216 98 777 123'
    },
    {
      date: '22/10/2026 09:30',
      user: 'h.zribi',
      actionType: 'Validation',
      entity: 'Dossier',
      reference: '151',
      ip: '10.2.8.12',
      details: 'Validation du dossier numéro 151.'
    },
    {
      date: '21/10/2026 17:05',
      user: 'n.cherif',
      actionType: 'Création',
      entity: 'Utilisateur',
      reference: '27',
      ip: '10.2.1.5',
      details: 'Création de l’utilisateur numéro 27.'
    },
    {
      date: '20/10/2026 10:44',
      user: 'n.cherif',
      actionType: 'Suppression',
      entity: 'Document',
      reference: '88',
      ip: '10.2.1.5',
      details: 'Suppression du document numéro 88.'
    }
  ]);

  // =====================================
  // COLONNES DU TABLEAU
  // =====================================

  readonly columns: TableColumn[] = [
    { key: 'date', label: 'Date' },
    { key: 'user', label: 'Utilisateur' },
    { key: 'actionType', label: "Type d'action" },
    { key: 'entity', label: 'Entité' },
    { key: 'reference', label: 'N°' },
    { key: 'ip', label: 'Adresse IP' }
  ];

  // =====================================
  // ACTION SÉLECTIONNÉE
  // =====================================

  readonly selectedAction = signal<AuditAction>({
    date: '23/10/2026 11:52',
    user: 'h.zribi',
    actionType: 'Modification',
    entity: 'Dossier',
    reference: '148',
    ip: '10.2.8.12',
    details: 'Téléphone du bénéficiaire modifié : +216 98 123 456 → +216 98 777 123'
  });

  // =====================================
  // FILTRAGE DU JOURNAL
  // =====================================

  readonly filteredActions = computed(() => {

    const user = this.selectedUser();
    const actionType = this.selectedActionType();
    const entity = this.selectedEntity();
    const month = this.selectedMonth();

    return this.actions().filter(action => {

      const userMatch =
        user === 'Tous les utilisateurs' ||
        action.user === user;

      const actionMatch =
        actionType === 'Toutes les actions' ||
        action.actionType === actionType;

      const entityMatch =
        entity === 'Toutes les entités' ||
        action.entity === entity;

      const monthPattern = this.monthMap[month];

      const monthMatch =
        month === 'Tous les mois' ||
        action.date.includes(monthPattern);

      return userMatch && actionMatch && entityMatch && monthMatch;
    });
  });

  // =====================================
  // MODIFICATION DES FILTRES
  // =====================================

  updateUser(value: string): void {
    this.selectedUser.set(value);
  }

  updateActionType(value: string): void {
    this.selectedActionType.set(value);
  }

  updateEntity(value: string): void {
    this.selectedEntity.set(value);
  }

  updateMonth(value: string): void {
    this.selectedMonth.set(value);
  }

  // =====================================
  // ANNULER LES FILTRES
  // =====================================

  resetFilters(): void {
    this.selectedUser.set('Tous les utilisateurs');
    this.selectedActionType.set('Toutes les actions');
    this.selectedEntity.set('Toutes les entités');
    this.selectedMonth.set('Octobre 2026');
  }

  // =====================================
  // EXPORTER LE JOURNAL
  // =====================================

  exportJournal(): void {

    const headers = [
      'Date',
      'Utilisateur',
      "Type d'action",
      'Entité',
      'Référence',
      'Adresse IP',
      'Détails'
    ];

    const rows = this.filteredActions().map(action => [
      action.date,
      action.user,
      action.actionType,
      action.entity,
      action.reference,
      action.ip,
      action.details
    ]);

    const csv = [
      headers,
      ...rows
    ].map(row =>
      row.map(value =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(';')
    ).join('\n');

    const blob = new Blob(
      ['\uFEFF' + csv],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'journal-audit.csv';
    link.click();

    URL.revokeObjectURL(url);
  }
}
