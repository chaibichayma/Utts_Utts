
import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

import { TableColumn } from '../../../../core/models/financing.model';

import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppFooter } from '../../../../shared/components/app-footer/app-footer';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { FormSection } from '../../../../shared/components/form-section/form-section';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface FinancingDossier {
  reference: string;
  applicant: string;
  label: string;
}

interface AvailableGuarantor {
  cin: string;
  fullName: string;
  fullNameAr: string;
  profession: string;
}

interface AttachedGuarantor {
  id: number;
  fullName: string;
  fullNameAr: string;
  cin: string;
  profession: string;
  commitmentDate: string;
}

@Component({
  selector: 'app-financing-guarantors',
  standalone: true,
  imports: [
    AppButton,
    DataTable,
    AppFooter,
    PageHeader,
    FormSection,
    SelectField,
    FormField,
    AppCard,
    SummaryHeader,
    ConfirmationDialog,
  ],
  templateUrl: './financing-guarantors.html',
  styleUrl: './financing-guarantors.css',
})
export class FinancingGuarantors {
  constructor(private router: Router) {}

  // Dossiers disponibles
  readonly dossiers = signal<FinancingDossier[]>([
    {
      reference: 'DOS-2026-0148',
      applicant: 'Salma Gharbi',
      label: 'DOS-2026-0148 - Salma Gharbi',
    },
    {
      reference: 'DOS-2024-0091',
      applicant: 'Ahmed Ben Ali',
      label: 'DOS-2024-0091 - Ahmed Ben Ali',
    },
  ]);

  // Garants disponibles
  readonly availableGuarantors = signal<AvailableGuarantor[]>([
    {
      cin: '05718924',
      fullName: 'Mourad Gharbi',
      fullNameAr: 'مراد الغربي',
      profession: 'Enseignant',
    },
    {
      cin: '04361287',
      fullName: 'Hichem Bouzid',
      fullNameAr: 'هشام بوزيد',
      profession: 'Technicien',
    },
    {
      cin: '07052641',
      fullName: 'Leila Karray',
      fullNameAr: 'ليلى القراي',
      profession: 'Infirmière',
    },
    {
      cin: '06194853',
      fullName: 'Samir Fourati',
      fullNameAr: 'سمير الفراتي',
      profession: 'Comptable',
    },
    {
      cin: '08437216',
      fullName: 'Rim Zouari',
      fullNameAr: 'ريم الزواري',
      profession: 'Pharmacienne',
    },
    {
      cin: '03925746',
      fullName: 'Nabil Chtourou',
      fullNameAr: 'نبيل الشطورو',
      profession: 'Agent municipal',
    },
  ]);

  // Sélections du formulaire
  readonly selectedDossier = signal('DOS-2026-0148');
  readonly selectedGuarantor = signal('04361287');
  readonly commitmentDate = signal('2026-04-24');

  // Garants déjà rattachés
  readonly attachedGuarantors = signal<AttachedGuarantor[]>([
    {
      id: 1,
      fullName: 'Mourad Gharbi',
      fullNameAr: 'مراد الغربي',
      cin: '05718924',
      profession: 'Enseignant',
      commitmentDate: '24/04/2026',
    },
    {
      id: 2,
      fullName: 'Hichem Bouzid',
      fullNameAr: 'هشام بوزيد',
      cin: '04361287',
      profession: 'Technicien',
      commitmentDate: '24/04/2026',
    },
  ]);

  // Dossier actuellement sélectionné
  readonly currentDossier = computed(() =>
    this.dossiers().find(
      dossier => dossier.reference === this.selectedDossier()
    )
  );

  // CONFIRMATION DE RATTACHEMENT
readonly showAttachConfirmation = signal(false);

readonly selectedGuarantorDetails = computed(() =>
  this.availableGuarantors().find(
    item => item.cin === this.selectedGuarantor()
  )
);

openAttachConfirmation(): void {
  this.showAttachConfirmation.set(true);
}

confirmAttachGuarantor(): void {
  this.showAttachConfirmation.set(false);
  this.attachGuarantor();
}

cancelAttachConfirmation(): void {
  this.showAttachConfirmation.set(false);
}

  // Colonnes du tableau
  readonly columns: TableColumn[] = [
    {
      key: 'fullName',
      label: 'GARANT · FR',
      width: '20%',
    },
    {
      key: 'fullNameAr',
      label: 'GARANT · AR',
      width: '20%',
    },
    {
      key: 'cin',
      label: 'CIN',
      width: '15%',
    },
    {
      key: 'profession',
      label: 'PROFESSION',
      width: '20%',
    },
    {
      key: 'commitmentDate',
      label: "DATE D'ENGAGEMENT",
      width: '25%',
    },
  ];

  // Mise à jour des sélections
  onDossierChange(value: string): void {
  this.selectedDossier.set(value);
}


onGuarantorChange(value: string): void {
  this.selectedGuarantor.set(value);
}

onDateChange(value: string): void {
  this.commitmentDate.set(value);
}

 

  // Rattacher un garant
  attachGuarantor(): void {
    const guarantor = this.availableGuarantors().find(
      item => item.cin === this.selectedGuarantor()
    );

    if (!guarantor || !this.commitmentDate()) {
      return;
    }

    const alreadyAttached = this.attachedGuarantors().some(
      item => item.cin === guarantor.cin
    );

    if (alreadyAttached) {
      alert('Ce garant est déjà rattaché à ce dossier.');
      return;
    }

    const [year, month, day] = this.commitmentDate().split('-');

    const newGuarantor: AttachedGuarantor = {
      id: Date.now(),
      fullName: guarantor.fullName,
      fullNameAr: guarantor.fullNameAr,
      cin: guarantor.cin,
      profession: guarantor.profession,
      commitmentDate: `${day}/${month}/${year}`,
    };

    this.attachedGuarantors.update(items => [
      ...items,
      newGuarantor,
    ]);
  }

  // Annuler
  cancel(): void {
    this.router.navigate(['/financing/applicants']);
  }
}
