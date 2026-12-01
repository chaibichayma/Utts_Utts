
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

interface Convention {
  id: number;
  numero: string;
  dossier: string;
  beneficiaire: string;
  genereeLe: string;
  signeeLe: string;
  fichier: string;
  statut: string;
}

@Component({
  selector: 'app-signatures',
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
  templateUrl: './signatures.html',
  styleUrl: './signatures.css',
})
export class Signatures {

  constructor(private readonly router: Router) {}

  // CONVENTIONS

  readonly conventions = signal<Convention[]>([
    {
      id: 1,
      numero: 'CONV-2026-0042',
      dossier: 'DOS-2026-0148',
      beneficiaire: 'Salma Gharbi',
      genereeLe: '14/05/2026',
      signeeLe: '20/05/2026',
      fichier: 'convention_0042.pdf',
      statut: 'Signée',
    },
    {
      id: 2,
      numero: 'CONV-2026-0043',
      dossier: 'DOS-2026-0151',
      beneficiaire: 'Ahmed Ben Ali',
      genereeLe: '02/06/2026',
      signeeLe: '—',
      fichier: '—',
      statut: 'À signer',
    },
    {
      id: 3,
      numero: 'CONV-2026-0039',
      dossier: 'DOS-2026-0139',
      beneficiaire: 'Mohamed Jebali',
      genereeLe: '20/04/2026',
      signeeLe: '28/04/2026',
      fichier: 'convention_0039.pdf',
      statut: 'Signée',
    },
  ]);

  // SÉLECTION

  readonly selectedConvention = signal('CONV-2026-0043');

  readonly signatureDate = signal('2026-06-05');

  readonly signatureFile = signal('convention_0043_signee.pdf');

  readonly conventionOptions = computed(() =>
    this.conventions()
      .filter(convention => convention.statut === 'À signer')
      .map(convention =>
        `${convention.numero} · ${convention.beneficiaire}`
      )
  );

  // COLONNES DU TABLEAU

  readonly conventionColumns: TableColumn[] = [
    {
      key: 'numero',
      label: 'NUMÉRO',
      width: '14%',
      sortable: false,
    },
    {
      key: 'dossier',
      label: 'DOSSIER',
      width: '14%',
      sortable: false,
    },
    {
      key: 'beneficiaire',
      label: 'BÉNÉFICIAIRE',
      width: '14%',
      sortable: false,
    },
    {
      key: 'genereeLe',
      label: 'GÉNÉRÉE LE',
      width: '14%',
      sortable: false,
    },
    {
      key: 'signeeLe',
      label: 'SIGNÉE LE',
      width: '14%',
      sortable: false,
    },
    {
      key: 'fichier',
      label: 'FICHIER',
      width: '18%',
      sortable: false,
    },
    {
      key: 'statut',
      label: 'STATUT',
      width: '12%',
      type: 'status',
      sortable: false,
    },
  ];

  // DONNÉES DU TABLEAU

  readonly tableRows = computed(() => this.conventions());

  // CHANGEMENT DE CONVENTION

  onConventionChange(value: string): void {
    const convention = this.conventions().find(
      item => `${item.numero} · ${item.beneficiaire}` === value
    );

    if (!convention) return;

    this.selectedConvention.set(convention.numero);
  }

  readonly showSignatureConfirmation = signal(false);

openSignatureConfirmation(): void {
  this.showSignatureConfirmation.set(true);
}

confirmSaveSignature(): void {
  this.showSignatureConfirmation.set(false);
  this.saveSignature();
}

cancelSignatureConfirmation(): void {
  this.showSignatureConfirmation.set(false);
}

  onDateChange(value: string): void {
    this.signatureDate.set(value);
  }

  onFileChange(value: string): void {
    this.signatureFile.set(value);
  }

  // ENREGISTRER LA SIGNATURE

  saveSignature(): void {
    const convention = this.conventions().find(
      item => item.numero === this.selectedConvention()
    );

    if (!convention) return;

    if (!this.signatureDate() || !this.signatureFile().trim()) {
      alert('Veuillez renseigner la date et le nom du fichier.');
      return;
    }

    const formattedDate = new Date(
      `${this.signatureDate()}T00:00:00`
    ).toLocaleDateString('fr-FR');

    this.conventions.update(items =>
      items.map(item =>
        item.id === convention.id
          ? {
              ...item,
              signeeLe: formattedDate,
              fichier: this.signatureFile().trim(),
              statut: 'Signée',
            }
          : item
      )
    );

    const nextConvention = this.conventions().find(
      item => item.statut === 'À signer'
    );

    this.selectedConvention.set(nextConvention?.numero ?? '');

    this.signatureDate.set('');
    this.signatureFile.set('');

    alert('La signature a été enregistrée avec succès.');
  }

  cancel(): void {
    this.router.navigateByUrl('/conventions/generate');
  }
}
