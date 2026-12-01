
import { Component, computed, signal } from '@angular/core';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { TableColumn } from '../../../../core/models/financing.model';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';



interface ProjectSector {
  labelFr: string;
  labelAr: string;
}

interface Specialty {
  sector: string;
  labelFr: string;
  labelAr: string;
}

interface InterventionAxis {
  labelFr: string;
  labelAr: string;
}

@Component({
  selector: 'app-project-catalogs',
  standalone: true,
  imports: [
    PageHeader,
    SummaryHeader,
    AppCard,
    FormField,
    SelectField,
    DataTable,
    AppButton,
    ConfirmationDialog,
  ],
  templateUrl: './project-catalogs.html',
  styleUrl: './project-catalogs.css'
})
export class ProjectCatalogs {

  // ================================
  // SECTEURS D'ACTIVITÉ
  // ================================

  readonly sectorForm = signal<ProjectSector>({
    labelFr: '',
    labelAr: ''
  });

  readonly sectors = signal<ProjectSector[]>([
    {
      labelFr: 'Artisanat',
      labelAr: 'الحرف اليدوية'
    },
    {
      labelFr: 'Agriculture',
      labelAr: 'الفلاحة'
    },
    {
      labelFr: 'Commerce',
      labelAr: 'التجارة'
    }
  ]);

  readonly sectorOptions = computed(() =>
    this.sectors().map(sector => sector.labelFr)
  );

  updateSectorField(
    field: keyof ProjectSector,
    value: string
  ): void {
    this.sectorForm.update(current => ({
      ...current,
      [field]: value
    }));
  }

  // ================================
  // SPÉCIALITÉS
  // ================================

  readonly specialtyForm = signal<Specialty>({
    sector: 'Artisanat',
    labelFr: '',
    labelAr: ''
  });

  readonly specialties = signal<Specialty[]>([
    {
      sector: 'Artisanat',
      labelFr: 'Menuiserie',
      labelAr: 'نجارة'
    },
    {
      sector: 'Artisanat',
      labelFr: 'Poterie',
      labelAr: 'فخار'
    },
    {
      sector: 'Artisanat',
      labelFr: 'Tissage',
      labelAr: 'نسيج'
    },
    {
      sector: 'Artisanat',
      labelFr: 'Couture',
      labelAr: 'خياطة'
    }
  ]);

  readonly filteredSpecialties = computed(() =>
    this.specialties().filter(
      specialty =>
        specialty.sector === this.specialtyForm().sector
    )
  );

  readonly specialtyColumns: TableColumn[] = [
    { key: 'sector', label: 'Secteur' },
    { key: 'labelFr', label: 'Spécialité - FR' },
    { key: 'labelAr', label: 'Spécialité - AR' }
  ];

  updateSpecialtySector(value: string): void {
    this.specialtyForm.update(current => ({
      ...current,
      sector: value
    }));
  }

  updateSpecialtyField(
    field: 'labelFr' | 'labelAr',
    value: string
  ): void {
    this.specialtyForm.update(current => ({
      ...current,
      [field]: value
    }));
  }

  // ================================
  // AXES D'INTERVENTION
  // ================================

  readonly axisForm = signal<InterventionAxis>({
    labelFr: '',
    labelAr: ''
  });

  readonly axes = signal<InterventionAxis[]>([
    {
      labelFr: 'Autonomie',
      labelAr: 'الاستقلالية'
    }
  ]);

  updateAxisField(
    field: keyof InterventionAxis,
    value: string
  ): void {
    this.axisForm.update(current => ({
      ...current,
      [field]: value
    }));
  }

  // ================================
  // ENREGISTREMENT
  // ================================

  save(): void {
    const sector = this.sectorForm();
    const specialty = this.specialtyForm();
    const axis = this.axisForm();

    // Enregistrer le secteur
    if (sector.labelFr.trim() && sector.labelAr.trim()) {
      const exists = this.sectors().some(
        item =>
          item.labelFr.toLowerCase() === sector.labelFr.trim().toLowerCase()
      );

      if (!exists) {
        this.sectors.update(items => [
          ...items,
          {
            labelFr: sector.labelFr.trim(),
            labelAr: sector.labelAr.trim()
          }
        ]);

        this.sectorForm.set({
          labelFr: '',
          labelAr: ''
        });
      }
    }

    // Enregistrer la spécialité
    if (
      specialty.sector &&
      specialty.labelFr.trim() &&
      specialty.labelAr.trim()
    ) {
      const exists = this.specialties().some(
        item =>
          item.sector === specialty.sector &&
          item.labelFr.toLowerCase() === specialty.labelFr.trim().toLowerCase()
      );

      if (!exists) {
        this.specialties.update(items => [
          ...items,
          {
            sector: specialty.sector,
            labelFr: specialty.labelFr.trim(),
            labelAr: specialty.labelAr.trim()
          }
        ]);

        this.specialtyForm.update(current => ({
          ...current,
          labelFr: '',
          labelAr: ''
        }));
      }
    }

    // Enregistrer l'axe d'intervention
    if (axis.labelFr.trim() && axis.labelAr.trim()) {
      const exists = this.axes().some(
        item =>
          item.labelFr.toLowerCase() === axis.labelFr.trim().toLowerCase()
      );

      if (!exists) {
        this.axes.update(items => [
          ...items,
          {
            labelFr: axis.labelFr.trim(),
            labelAr: axis.labelAr.trim()
          }
        ]);

        this.axisForm.set({
          labelFr: '',
          labelAr: ''
        });
      }
    }
  }

  // =====================================
// CONFIRMATION ENREGISTREMENT
// =====================================

readonly showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSave(): void {
  this.showSaveConfirmation.set(false);
  this.save();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

  // ================================
  // ANNULATION
  // ================================

  cancel(): void {
    this.sectorForm.set({
      labelFr: '',
      labelAr: ''
    });

    this.specialtyForm.set({
      sector: this.sectorOptions()[0] ?? '',
      labelFr: '',
      labelAr: ''
    });

    this.axisForm.set({
      labelFr: '',
      labelAr: ''
    });
  }
}
