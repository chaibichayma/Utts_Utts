
import { Component, computed, signal } from '@angular/core';

import { TableColumn } from '../../../../core/models/financing.model';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { FormSection } from '../../../../shared/components/form-section/form-section';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface DocumentRecord {
  id: number;
  fileName: string;
  documentType: string;
  attachment: string;
  depositedAt: string;
  depositedBy: string;
}

@Component({
  selector: 'app-upload-document',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    AppButton,
    DataTable,
    FormSection,
    FormField,
    SelectField,
    ReadonlyField,
    ConfirmationDialog,
  ],
  templateUrl: './upload-document.html',
  styleUrl: './upload-document.css',
})
export class UploadDocument {
  readonly dossiers = [
    {
      reference: 'DOS-2026-0148',
      beneficiary: 'Salma Gharbi',
    },
    {
      reference: 'DOS-2026-0151',
      beneficiary: 'Ahmed Ben Ali',
    },
    {
      reference: 'DOS-2026-0155',
      beneficiary: 'Nour Hamdi',
    },
  ];

  readonly visits = [
    '21/07/2026',
    '15/07/2026',
    '10/06/2026',
  ];

  readonly litigationOptions = [
    'Aucun',
    'Contentieux DOS-2026-0148',
    'Contentieux DOS-2026-0151',
  ];

  readonly documentTypes = [
    'PV de visite',
    'Convention',
    'Rapport d’étude terrain',
    'Pièce du dossier',
    'Document de litige',
    'Autre document',
  ];

  readonly selectedDossier = signal('DOS-2026-0148');
  readonly selectedVisit = signal('21/07/2026');
  readonly selectedLitigation = signal('Aucun');
  readonly selectedDocumentType = signal('PV de visite');

  readonly fileName = signal('pv_visite_2026-07-21.pdf');
  readonly selectedFile = signal<File | null>(null);

  readonly depositedAt = signal('22/07/2026 09:41');
  readonly depositedBy = signal('Meriem Ben Amor');

  readonly feedback = signal('');
  readonly isError = signal(false);

  readonly documents = signal<DocumentRecord[]>([
    {
      id: 1,
      fileName: 'pv_visite_2026-07-21.pdf',
      documentType: 'PV de visite',
      attachment: 'Visite du 21/07/2026',
      depositedAt: '22/07/2026',
      depositedBy: 'Meriem Ben Amor',
    },
    {
      id: 2,
      fileName: 'convention_0042.pdf',
      documentType: 'Convention',
      attachment: 'Dossier',
      depositedAt: '20/05/2026',
      depositedBy: 'Hatem Zribi',
    },
    {
      id: 3,
      fileName: 'rapport_etude_0148.pdf',
      documentType: 'Rapport d’étude terrain',
      attachment: 'Dossier',
      depositedAt: '08/05/2026',
      depositedBy: 'Samia Ferchichi',
    },
    {
      id: 4,
      fileName: 'cin_salma_gharbi.pdf',
      documentType: 'Pièce du dossier',
      attachment: 'Dossier',
      depositedAt: '20/04/2026',
      depositedBy: 'Meriem Ben Amor',
    },
  ]);

  readonly columns: TableColumn[] = [
    { key: 'fileName', label: 'NOM DU FICHIER', width: '20%' },
    { key: 'documentType', label: 'TYPE DE DOCUMENT', width: '20%' },
    { key: 'attachment', label: 'RATTACHEMENT', width: '20%' },
    { key: 'depositedAt', label: 'DÉPOSÉ LE', width: '20%' },
    { key: 'depositedBy', label: 'PAR', width: '20%' },
  ];

  readonly documentCount = computed(() => this.documents().length);

  updateDossierValue(value: string): void {
  this.selectedDossier.set(value);
}

updateVisitValue(value: string): void {
  this.selectedVisit.set(value);
}

updateLitigationValue(value: string): void {
  this.selectedLitigation.set(value);
}

updateDocumentTypeValue(value: string): void {
  this.selectedDocumentType.set(value);
}

  readonly sharingPath = computed(() => {
    const reference = this.selectedDossier();
    return `\\\\partage\\utss\\${reference}\\visites\\`;
  });

  updateDossier(event: Event): void {
    this.selectedDossier.set(
      (event.target as HTMLSelectElement).value
    );
    this.feedback.set('');
  }

  updateVisit(event: Event): void {
    this.selectedVisit.set(
      (event.target as HTMLSelectElement).value
    );
  }

  updateLitigation(event: Event): void {
    this.selectedLitigation.set(
      (event.target as HTMLSelectElement).value
    );
  }

  updateDocumentType(event: Event): void {
    this.selectedDocumentType.set(
      (event.target as HTMLSelectElement).value
    );
  }

  updateFile(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0] ?? null;

    this.selectedFile.set(file);

    if (file) {
      this.fileName.set(file.name);
      this.feedback.set('');
    }
  }

  private formatToday(): string {
    return new Intl.DateTimeFormat('fr-FR').format(new Date());
  }

  private getAttachment(): string {
    if (this.selectedLitigation() !== 'Aucun') {
      return this.selectedLitigation();
    }

    if (this.selectedDocumentType() === 'PV de visite') {
      return `Visite du ${this.selectedVisit()}`;
    }

    return 'Dossier';
  }

  // ========================================
// CONFIRMATION DÉPÔT DU DOCUMENT
// ========================================

readonly showDepositConfirmation = signal(false);

openDepositConfirmation(): void {
  this.showDepositConfirmation.set(true);
}

confirmDepositDocument(): void {
  this.showDepositConfirmation.set(false);
  this.depositDocument();
}

cancelDepositConfirmation(): void {
  this.showDepositConfirmation.set(false);
}

  depositDocument(): void {
    if (!this.selectedFile()) {
      this.feedback.set('Veuillez sélectionner un fichier à déposer.');
      this.isError.set(true);
      return;
    }

    const newDocument: DocumentRecord = {
      id: Math.max(0, ...this.documents().map((doc) => doc.id)) + 1,
      fileName: this.fileName(),
      documentType: this.selectedDocumentType(),
      attachment: this.getAttachment(),
      depositedAt: this.formatToday(),
      depositedBy: this.depositedBy(),
    };

    this.documents.update((items) => [newDocument, ...items]);

    this.feedback.set('Le document a été ajouté à la liste.');
    this.isError.set(false);

    this.selectedFile.set(null);
  }

  cancel(): void {
    this.selectedDossier.set('DOS-2026-0148');
    this.selectedVisit.set('21/07/2026');
    this.selectedLitigation.set('Aucun');
    this.selectedDocumentType.set('PV de visite');
    this.fileName.set('');
    this.selectedFile.set(null);
    this.feedback.set('');
  }
}
