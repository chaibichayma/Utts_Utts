
import { Component, computed, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { InfoAlert } from '../../../../shared/components/info-alert/info-alert';
import { InfoNote } from '../../../../shared/components/info-note/info-note';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { ReadonlyField } from '../../../../shared/components/readonly-field/readonly-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { FormSection } from '../../../../shared/components/form-section/form-section';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { RepaymentProgress } from '../../../../shared/components/repayment-progress/repayment-progress';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { DataTablePagination } from '../../../../shared/components/data-table-pagination/data-table-pagination';
import { TableColumn } from '../../../../core/models/financing.model';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface DossierDetail {
  reference: string;
  nom: string;
  prenom: string;
  nomAr: string;
  prenomAr: string;
  cin: string;
  gouvernorat: string;
  specialite: string;
  campagne: string;
  sourceFinancement: string;
  sexe: string;
  dateNaissance: string;
  telephone: string;
  email: string;
  adresseFR: string;
  adresseAR: string;
  delegation: string;
  localite: string;

  // PROJET
  titreProjetFR: string;
  titreProjetAR: string;
  secteurFR: string;
  secteurAR: string;
  specialiteFR: string;
  specialiteAR: string;
  savoirFaireFR: string;
  savoirFaireAR: string;
  equipementsFR: string;
  equipementsAR: string;
  emploisPrevus: string;
  surfaceAtelier: string;

  // FINANCEMENT
  montantAlloue: string;
  ligneFinancement: string;
  tauxInteret: string;

  // REMBOURSEMENT
  duree: string;
  premierMois: string;
  nombreTraites: string;
  montantParTraite: string;

  // GARANT
garantNomFR: string;
garantNomAR: string;
garantCIN: string;
garantTelephone: string;
garantAdresseFR: string;
garantAdresseAR: string;
garantProfessionFR: string;
garantProfessionAR: string;
garantEmployeurFR: string;
garantEmployeurAR: string;
garantRIB: string;
// SUIVI TERRAIN
constatTerrainFR: string;
constatTerrainAR: string;
}

@Component({
  selector: 'app-modification-detail',
  standalone: true,
  imports: [
    PageHeader,
    InfoAlert,
    InfoNote,
    AppCard,
    SummaryHeader,
    ReadonlyField,
    FormField,
    FormSection,
    AppButton,
    RepaymentProgress,
    DataTable,
    DataTablePagination,
    ConfirmationDialog,
  ],
  templateUrl: './modification-detail.html',
  styleUrl: './modification-detail.css',
})
export class ModificationDetail {

  // =====================================
  // DONNÉES DU DOSSIER
  // =====================================

  readonly dossier = signal<DossierDetail>({
    reference: 'DEM-2026-342',

    // IDENTITÉ
    nom: 'Gharbi',
    prenom: 'Salma',
    nomAr: 'الغربي',
    prenomAr: 'سلمى',
    cin: '11740682',
    gouvernorat: 'Sfax',
    specialite: 'Artisanat',
    campagne: 'Artisanat 2026',
    sourceFinancement: 'BTS / UTSS + Fonds UTSS',
    sexe: 'Féminin',
    dateNaissance: '1991-03-14',
    telephone: '+216 27 560 843',
    email: 'salma.gharbi@example.com',
    adresseFR: '18 rue des Jasmins, 3021 Sakiet Ezzit',
    adresseAR: '18 نهج الياسمين، 3021 ساقية الزيت',
    delegation: 'Sakiet Ezzit',
    localite: 'Chihia',

    // PROJET
    titreProjetFR: 'Atelier de tissage',
    titreProjetAR: 'ورشة نسيج',
    secteurFR: 'Artisanat',
    secteurAR: 'الصناعات التقليدية',
    specialiteFR: 'Tissage traditionnel et articles décoratifs',
    specialiteAR: 'النسيج التقليدي ومواد الزينة',
    savoirFaireFR: "Tissage manuel · 8 ans d'expérience",
    savoirFaireAR: 'النسيج اليدوي · خبرة 8 سنوات',
    equipementsFR: 'Deux métiers à tisser et matériel de finition',
    equipementsAR: 'نولان للنسج ومعدات التشطيب',
    emploisPrevus: '3',
    surfaceAtelier: '45 m²',

    // FINANCEMENT
    montantAlloue: '12 000 DT',
    ligneFinancement: 'Hybride',
    tauxInteret: '0 %',

    // REMBOURSEMENT
    duree: '2 ans et 0 mois',
    premierMois: 'Mai 2026',
    nombreTraites: '24',
    montantParTraite: '350 DT',

    // GARANT
garantNomFR: 'Youssef Gharbi',
garantNomAR: 'يوسف الغربي',
garantCIN: '08361495',
garantTelephone: '+216 98 430 715',
garantAdresseFR: '42 avenue de la Liberté, 3021 Sakiet Ezzit',
garantAdresseAR: '42 شارع الحرية، 3021 ساقية الزيت',
garantProfessionFR: 'Technicien de maintenance',
garantProfessionAR: 'فني صيانة',
garantEmployeurFR: 'Société des équipements du Sahel',
garantEmployeurAR: 'شركة تجهيزات الساحل',
garantRIB: '10 001 1234567890123 45',
// SUIVI TERRAIN
constatTerrainFR: 'Deux métiers installés. Finitions et formation à poursuivre.',
constatTerrainAR: 'تم تركيب نولين. تتواصل أعمال التشطيب والتكوين.',
  });

  // =====================================
  // VALEURS INITIALES
  // =====================================

  private readonly initialValues: DossierDetail = {
    ...this.dossier(),
  };

  // =====================================
// CONFIRMATION SUPPRESSION DOCUMENT
// =====================================

readonly showDeleteDialog = signal(false);

readonly selectedDocument = signal<{
  id: number;
  name: string;
  nameAr: string;
  filename: string;
  format: string;
  size: string;
  date: string;
} | null>(null);

openDeleteDialog(row: object): void {
  this.selectedDocument.set(row as {
    id: number;
    name: string;
    nameAr: string;
    filename: string;
    format: string;
    size: string;
    date: string;
  });

  this.showDeleteDialog.set(true);
}

cancelDelete(): void {
  this.showDeleteDialog.set(false);
  this.selectedDocument.set(null);
}

confirmDelete(): void {
  const document = this.selectedDocument();

  if (!document) return;

  this.documents.update(items =>
    items.filter(
      item => (item as { id: number }).id !== document.id
    )
  );

  this.cancelDelete();
}

// =====================================
// ACTIONS DOCUMENTS
// =====================================

handleDocumentAction(event: {
  row: object;
  action: 'view' | 'delete';
}): void {

  const document = event.row as {
    id: number;
    name: string;
    filename: string;
  };

  if (event.action === 'view') {
    alert(`Consultation du document : ${document.filename}`);
    return;
  }

  if (event.action === 'delete') {
    this.openDeleteDialog(event.row);
  }
}

  // =====================================
  // CHAMPS MODIFIÉS
  // =====================================

  readonly modifiedFields = signal<Set<keyof DossierDetail>>(new Set());

  updateField(field: keyof DossierDetail, value: string): void {
    this.dossier.update(current => ({
      ...current,
      [field]: value,
    }));

    this.modifiedFields.update(fields => {
      const updated = new Set(fields);

      if (value !== this.initialValues[field]) {
        updated.add(field);
      } else {
        updated.delete(field);
      }

      return updated;
    });
  }

  isModified(field: keyof DossierDetail): boolean {
    return this.modifiedFields().has(field);
  }

  // =====================================
  // REMBOURSEMENT : INDICATEURS
  // =====================================

  readonly remboursement = {
    montantRemboursable: '8 400 DT',
    montantRegle: '2 100 DT',
    soldeRestant: '6 300 DT',
    tauxRemboursement: 25,
  };


/* ========================================
   DOCUMENTS
======================================== */

readonly documentColumns: TableColumn[] = [
  {
    key: 'name',
    label: 'TYPE · NOM DU FICHIER',
    width: '25%',
    type: 'document',
    secondaryKey: 'nameAr',
    tertiaryKey: 'filename',
    sortable: false,
  },
  {
    key: 'date',
    label: 'AJOUTÉ LE · AUTEUR',
    width: '25%',
    secondaryKey: 'author',
    sortable: false,
  },
  {
    key: 'format',
    label: 'FORMAT · TAILLE',
    width: '25%',
    secondaryKey: 'size',
    sortable: false,
  },
  {
    key: 'status',
    label: 'ÉTAT · ACTIONS',
    width: '25%',
    type: 'documentActions',
    sortable: false,
  },
];

readonly documents = signal<object[]>([
  {
    id: 1,
    name: 'CIN du demandeur · recto / verso',
    nameAr: 'بطاقة تعريف طالبة التمويل',
    filename: 'cin_salma_11740682.pdf',
    date: '20/04/2026',
    author: 'Meriem Ben Amor',
    format: 'PDF · 2 pages',
    size: '420 Ko',
    status: 'Envoyé',
  },
  {
    id: 2,
    name: 'Justificatif de domicile',
    nameAr: 'شهادة إقامة',
    filename: 'domicile_salma_gharbi.pdf',
    date: '20/04/2026',
    author: 'Meriem Ben Amor',
    format: 'PDF · 1 page',
    size: '186 Ko',
    status: 'Envoyé',
  },
  {
    id: 3,
    name: 'Devis des équipements',
    nameAr: 'عروض أسعار المعدات',
    filename: 'devis_tissage_salma.pdf',
    date: '22/04/2026',
    author: 'Meriem Ben Amor',
    format: 'PDF · 3 pages',
    size: '780 Ko',
    status: 'Envoyé',
  },
  {
    id: 4,
    name: 'Convention de financement signée',
    nameAr: 'اتفاقية التمويل الممضاة',
    filename: 'convention_DEM-2026-342.pdf',
    date: '28/04/2026',
    author: 'Meriem Ben Amor',
    format: 'PDF · 5 pages',
    size: '1,2 Mo',
    status: 'Envoyé',
  },
  {
    id: 5,
    name: 'CIN et engagement du garant',
    nameAr: 'بطاقة تعريف والتزام الضامن',
    filename: 'engagement_youssef_gharbi.pdf',
    date: '28/04/2026',
    author: 'Meriem Ben Amor',
    format: 'PDF · 3 pages',
    size: '640 Ko',
    status: 'Envoyé',
  },
  {
    id: 6,
    name: 'Rapport de visite terrain',
    nameAr: 'تقرير الزيارة الميدانية',
    filename: 'visite_atelier_20261012.pdf',
    date: '12/10/2026',
    author: 'Meriem Ben Amor',
    format: 'PDF · 2 pages',
    size: '930 Ko',
    status: 'Envoyé',
  },
]);




  // =====================================
  // REMBOURSEMENT : COLONNES DU TABLEAU
  // =====================================

  readonly repaymentColumns = [
    { key: 'numero', label: 'N° DE TRAITE' },
    { key: 'date', label: 'DATE' },
    { key: 'montant', label: 'MONTANT' },
    { key: 'statut', label: 'STATUT' },
  ];

  // =====================================
  // REMBOURSEMENT : ÉCHÉANCIER
  // =====================================

  readonly repaymentRows = [
    { numero: '01', date: '01/05/2026', montant: '350 DT', statut: 'Réglée' },
    { numero: '02', date: '01/06/2026', montant: '350 DT', statut: 'Réglée' },
    { numero: '03', date: '01/07/2026', montant: '350 DT', statut: 'Réglée' },
    { numero: '04', date: '01/08/2026', montant: '350 DT', statut: 'Réglée' },
    { numero: '05', date: '01/09/2026', montant: '350 DT', statut: 'Réglée' },
    { numero: '06', date: '01/10/2026', montant: '350 DT', statut: 'Réglée' },
    { numero: '07', date: '01/11/2026', montant: '350 DT', statut: 'À venir · prochaine' },
    { numero: '08', date: '01/12/2026', montant: '350 DT', statut: 'À venir' },
    { numero: '09', date: '01/01/2027', montant: '350 DT', statut: 'À venir' },
    { numero: '10', date: '01/02/2027', montant: '350 DT', statut: 'À venir' },
    { numero: '11', date: '01/03/2027', montant: '350 DT', statut: 'À venir' },
    { numero: '12', date: '01/04/2027', montant: '350 DT', statut: 'À venir' },
    { numero: '13', date: '01/05/2027', montant: '350 DT', statut: 'À venir' },
    { numero: '14', date: '01/06/2027', montant: '350 DT', statut: 'À venir' },
    { numero: '15', date: '01/07/2027', montant: '350 DT', statut: 'À venir' },
    { numero: '16', date: '01/08/2027', montant: '350 DT', statut: 'À venir' },
    { numero: '17', date: '01/09/2027', montant: '350 DT', statut: 'À venir' },
    { numero: '18', date: '01/10/2027', montant: '350 DT', statut: 'À venir' },
    { numero: '19', date: '01/11/2027', montant: '350 DT', statut: 'À venir' },
    { numero: '20', date: '01/12/2027', montant: '350 DT', statut: 'À venir' },
    { numero: '21', date: '01/01/2028', montant: '350 DT', statut: 'À venir' },
    { numero: '22', date: '01/02/2028', montant: '350 DT', statut: 'À venir' },
    { numero: '23', date: '01/03/2028', montant: '350 DT', statut: 'À venir' },
    { numero: '24', date: '01/04/2028', montant: '350 DT', statut: 'À venir' },
  ];

  // =====================================
  // REMBOURSEMENT : PAGINATION
  // =====================================

  readonly repaymentPage = signal(1);
  readonly repaymentPageSize = 8;

  readonly paginatedRepaymentRows = computed(() => {
    const start =
      (this.repaymentPage() - 1) * this.repaymentPageSize;

    return this.repaymentRows.slice(
      start,
      start + this.repaymentPageSize
    );
  });

  readonly repaymentStart = computed(() => {
    return (
      (this.repaymentPage() - 1) * this.repaymentPageSize + 1
    );
  });

  readonly repaymentEnd = computed(() => {
    return Math.min(
      this.repaymentPage() * this.repaymentPageSize,
      this.repaymentRows.length
    );
  });

  changeRepaymentPage(page: number): void {
    this.repaymentPage.set(page);
  }

  // =====================================
  // ROUTING
  // =====================================

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {
    const reference = this.route.snapshot.paramMap.get('reference');

    if (reference) {
      this.dossier.update(dossier => ({
        ...dossier,
        reference,
      }));
    }
  }

  // =====================================
  // ANNULER
  // =====================================

  cancel(): void {
    this.router.navigateByUrl('/financing/modifications');
  }

  // =====================================
  // SOUMETTRE
  // =====================================

  saveChanges(): void {
    if (this.modifiedFields().size === 0) {
      return;
    }

    alert('Les modifications ont été soumises pour validation.');
  }
}
