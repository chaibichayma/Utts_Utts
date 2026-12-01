
import { Component, computed, signal } from '@angular/core';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';

import { TableColumn } from '../../../../core/models/financing.model';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface DocumentItem {
  fileName: string;
  documentType: string;
  attachment: string;
  depositedAt: string;
  depositedBy: string;
  dossier: string;
  visit: string;
}

@Component({
  selector: 'app-documents-list',
  standalone: true,
  imports: [
    PageHeader,
    SummaryHeader,
    AppCard,
    SelectField,
    DataTable,
    AppButton,
    ConfirmationDialog,
  ],
  templateUrl: './documents-list.html',
  styleUrl: './documents-list.css'
})
export class DocumentsList {

  // =====================================
  // FILTRES
  // =====================================

  readonly selectedDossier = signal('DOS-2026-0148 - Salma Gharbi');
  readonly selectedVisit = signal('Toutes les visites');
  readonly selectedLitigation = signal('Tous');
  readonly selectedDocumentType = signal('Tous les types');

  readonly dossierOptions = [
    'DOS-2026-0148 - Salma Gharbi',
    'DOS-2026-0151 - Ahmed Trabelsi',
    'DOS-2026-0162 - Mariem Ben Ali'
  ];

  readonly visitOptions = [
    'Toutes les visites',
    'Visite du 21/07/2026'
  ];

  readonly litigationOptions = [
    'Tous',
    'Contentieux',
    'Hors contentieux'
  ];

  readonly documentTypeOptions = [
    'Tous les types',
    'Pièce du dossier',
    "Tableau d'amortissement",
    'Rapport étude terrain',
    'Convention',
    'PV de visite',
    'Document de litige'
  ];

  // =====================================
  // DOCUMENTS ENREGISTRÉS
  // =====================================

  readonly documents = signal<DocumentItem[]>([
    {
      fileName: 'cin_salma_gharbi.pdf',
      documentType: 'Pièce du dossier',
      attachment: 'Dossier',
      depositedAt: '20/04/2026',
      depositedBy: 'Meriem Ben Amor',
      dossier: 'DOS-2026-0148 - Salma Gharbi',
      visit: ''
    },
    {
      fileName: 'tableau_amortissement.pdf',
      documentType: "Tableau d'amortissement",
      attachment: 'Dossier',
      depositedAt: '22/04/2026',
      depositedBy: 'Meriem Ben Amor',
      dossier: 'DOS-2026-0148 - Salma Gharbi',
      visit: ''
    },
    {
      fileName: 'rapport_etude_0148.pdf',
      documentType: 'Rapport étude terrain',
      attachment: 'Dossier',
      depositedAt: '08/05/2026',
      depositedBy: 'Samia Ferchichi',
      dossier: 'DOS-2026-0148 - Salma Gharbi',
      visit: ''
    },
    {
      fileName: 'convention_0042.pdf',
      documentType: 'Convention',
      attachment: 'Dossier',
      depositedAt: '20/05/2026',
      depositedBy: 'Hatem Zribi',
      dossier: 'DOS-2026-0148 - Salma Gharbi',
      visit: ''
    },
    {
      fileName: 'pv_visite_2026-07-21.pdf',
      documentType: 'PV de visite',
      attachment: 'Visite du 21/07/2026',
      depositedAt: '22/07/2026',
      depositedBy: 'Meriem Ben Amor',
      dossier: 'DOS-2026-0148 - Salma Gharbi',
      visit: 'Visite du 21/07/2026'
    },
    {
      fileName: 'huissier_constat_01.pdf',
      documentType: 'Document de litige',
      attachment: 'Contentieux',
      depositedAt: '16/10/2026',
      depositedBy: 'Meriem Ben Amor',
      dossier: 'DOS-2026-0148 - Salma Gharbi',
      visit: ''
    }
  ]);

  // =====================================
  // COLONNES DU TABLEAU
  // =====================================

  readonly columns: TableColumn[] = [
    { key: 'fileName', label: 'Nom du fichier' },
    { key: 'documentType', label: 'Type de document' },
    { key: 'attachment', label: 'Rattachement' },
    { key: 'depositedAt', label: 'Déposé le' },
    { key: 'depositedBy', label: 'Par' }
  ];

  // =====================================
  // DOCUMENTS FILTRÉS
  // =====================================

  readonly filteredDocuments = computed(() => {
    return this.documents().filter(document => {

      const dossierMatch =
        document.dossier === this.selectedDossier();

      const visitMatch =
        this.selectedVisit() === 'Toutes les visites' ||
        document.visit === this.selectedVisit();

      const litigationMatch =
        this.selectedLitigation() === 'Tous' ||
        (
          this.selectedLitigation() === 'Contentieux' &&
          document.attachment === 'Contentieux'
        ) ||
        (
          this.selectedLitigation() === 'Hors contentieux' &&
          document.attachment !== 'Contentieux'
        );

      const typeMatch =
        this.selectedDocumentType() === 'Tous les types' ||
        document.documentType === this.selectedDocumentType();

      return dossierMatch && visitMatch && litigationMatch && typeMatch;
    });
  });

  // =====================================
// CONFIRMATION TÉLÉCHARGEMENT
// =====================================

readonly showDownloadConfirmation = signal(false);

openDownloadConfirmation(): void {
  this.showDownloadConfirmation.set(true);
}

confirmDownloadSelection(): void {
  this.showDownloadConfirmation.set(false);
  this.downloadSelection();
}

cancelDownloadConfirmation(): void {
  this.showDownloadConfirmation.set(false);
}

  // =====================================
  // MODIFICATION DES FILTRES
  // =====================================

  updateDossier(value: string): void {
    this.selectedDossier.set(value);
  }

  updateVisit(value: string): void {
    this.selectedVisit.set(value);
  }

  updateLitigation(value: string): void {
    this.selectedLitigation.set(value);
  }

  updateDocumentType(value: string): void {
    this.selectedDocumentType.set(value);
  }

  // =====================================
  // ANNULER LES FILTRES
  // =====================================

  resetFilters(): void {
    this.selectedDossier.set(this.dossierOptions[0]);
    this.selectedVisit.set('Toutes les visites');
    this.selectedLitigation.set('Tous');
    this.selectedDocumentType.set('Tous les types');
  }

  // =====================================
  // TÉLÉCHARGER LA SÉLECTION
  // =====================================

  downloadSelection(): void {
    const selectedDocuments = this.filteredDocuments();

    if (!selectedDocuments.length) {
      return;
    }

    const headers = [
      'Nom du fichier',
      'Type de document',
      'Rattachement',
      'Déposé le',
      'Déposé par'
    ];

    const rows = selectedDocuments.map(document => [
      document.fileName,
      document.documentType,
      document.attachment,
      document.depositedAt,
      document.depositedBy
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
    link.download = 'documents-selection.csv';
    link.click();

    URL.revokeObjectURL(url);
  }
}
