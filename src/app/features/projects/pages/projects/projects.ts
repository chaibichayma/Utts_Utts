
import { Component, computed, signal } from '@angular/core';

import { TableColumn } from '../../../../core/models/financing.model';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { ConfirmationDialog } from '../../../../shared/components/confirmation-dialog/confirmation-dialog';

interface ProjectRecord {
  id: number;
  code: string;
  labelFr: string;
  labelAr: string;
  source: string;
  startDate: string;
  endDate: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    AppButton,
    DataTable,
    SelectField,
    FormField,
    SummaryHeader,
    ConfirmationDialog,
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {

  // =====================================
  // FORMULAIRE
  // =====================================

  readonly selectedSource = signal('Fonds de soutien');

  readonly sourceOptions = [
    'Fonds de soutien',
    'Subvention du programme',
    'Projet de coopération',
    'Financement régional'
  ];

  readonly code = signal('PRJ-ART-27');
  readonly labelFr = signal('Programme artisanat 2027');
  readonly labelAr = signal('برنامج الحرف 2027');

  readonly startDate = signal('2027-01-01');
  readonly endDate = signal('2027-12-31');

  // =====================================
  // PROJETS EXISTANTS
  // =====================================

  readonly projects = signal<ProjectRecord[]>([
    {
      id: 1,
      code: 'PRJ-ART-26',
      labelFr: 'Programme artisanat',
      labelAr: 'برنامج الحرف',
      source: 'Fonds de soutien',
      startDate: '2026-01-01',
      endDate: '2026-12-31'
    },
    {
      id: 2,
      code: 'PRJ-AGR-25',
      labelFr: 'Programme agricole',
      labelAr: 'برنامج فلاحي',
      source: 'Subvention du programme',
      startDate: '2025-03-01',
      endDate: '2025-12-31'
    },
    {
      id: 3,
      code: 'PRJ-COOP-24',
      labelFr: 'Coopération Sfax Sud',
      labelAr: 'تعاون صفاقس الجنوبية',
      source: 'Projet de coopération',
      startDate: '2024-01-01',
      endDate: '2026-12-31'
    }
  ]);

  // =====================================
  // TABLEAU
  // =====================================

  readonly projectCount = computed(() => this.projects().length);

  readonly projectsDescription = computed(() =>
    `${this.projectCount()} projets.`
  );

  readonly columns: TableColumn[] = [
    { key: 'code', label: 'CODE', width: '18%' },
    { key: 'labelFr', label: 'INTITULÉ - FR', width: '20%' },
    { key: 'labelAr', label: 'INTITULÉ - AR', width: '20%' },
    { key: 'source', label: 'SOURCE', width: '22%' },
    { key: 'period', label: 'PÉRIODE', width: '20%' }
  ];

  readonly projectRows = computed(() =>
    this.projects().map(project => ({
      code: project.code,
      labelFr: project.labelFr,
      labelAr: project.labelAr,
      source: project.source,
      period: `${this.formatDate(project.startDate)} – ${this.formatDate(project.endDate)}`
    }))
  );

  // =====================================
  // MISE À JOUR DES CHAMPS
  // =====================================

  updateSource(value: string): void {
    this.selectedSource.set(value);
  }

  updateCode(value: string): void {
    this.code.set(value);
  }

  updateLabelFr(value: string): void {
    this.labelFr.set(value);
  }

  // CONFIRMATION D'ENREGISTREMENT
readonly showSaveConfirmation = signal(false);

openSaveConfirmation(): void {
  this.showSaveConfirmation.set(true);
}

confirmSaveProject(): void {
  this.showSaveConfirmation.set(false);
  this.saveProject();
}

cancelSaveConfirmation(): void {
  this.showSaveConfirmation.set(false);
}

  updateLabelAr(value: string): void {
    this.labelAr.set(value);
  }

  updateStartDate(value: string): void {
    this.startDate.set(value);
  }

  updateEndDate(value: string): void {
    this.endDate.set(value);
  }

  // =====================================
  // ENREGISTRER UN PROJET
  // =====================================

  saveProject(): void {
    const codeValue = this.code().trim();
    const labelFrValue = this.labelFr().trim();
    const labelArValue = this.labelAr().trim();

    if (
      !codeValue ||
      !labelFrValue ||
      !labelArValue ||
      !this.selectedSource() ||
      !this.startDate() ||
      !this.endDate()
    ) {
      alert('Veuillez remplir tous les champs.');
      return;
    }

    if (this.startDate() > this.endDate()) {
      alert('La date de début doit être antérieure à la date de fin.');
      return;
    }

    const exists = this.projects().some(
      project => project.code.toLowerCase() === codeValue.toLowerCase()
    );

    if (exists) {
      alert('Ce code projet existe déjà.');
      return;
    }

    const newProject: ProjectRecord = {
      id: Math.max(0, ...this.projects().map(project => project.id)) + 1,
      code: codeValue,
      labelFr: labelFrValue,
      labelAr: labelArValue,
      source: this.selectedSource(),
      startDate: this.startDate(),
      endDate: this.endDate()
    };

    this.projects.update(items => [...items, newProject]);

    alert('Projet enregistré avec succès.');

    this.resetForm();
  }

  // =====================================
  // FORMATTAGE DES DATES
  // =====================================

  private formatDate(date: string): string {
    if (!date) {
      return '';
    }

    const [year, month, day] = date.split('-');
    return `${day}/${month}/${year}`;
  }

  // =====================================
  // RÉINITIALISER / ANNULER
  // =====================================

  resetForm(): void {
    this.selectedSource.set('Fonds de soutien');
    this.code.set('');
    this.labelFr.set('');
    this.labelAr.set('');
    this.startDate.set('');
    this.endDate.set('');
  }

  cancel(): void {
    this.resetForm();
  }
}
