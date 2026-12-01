
import { Component, signal } from '@angular/core';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { FormField } from '../../../../shared/components/form-field/form-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { TableColumn } from '../../../../core/models/financing.model';



interface FinancingSourceType {
  labelFr: string;
  labelAr: string;
  attachedSources: number;
}

interface FinancingLineType {
  labelFr: string;
  labelAr: string;
}

interface FunderRule {
  labelFr: string;
  labelAr: string;
}

@Component({
  selector: 'app-financing-catalogs',
  standalone: true,
  imports: [
    PageHeader,
    SummaryHeader,
    AppCard,
    FormField,
    DataTable,
    AppButton
  ],
  templateUrl: './financing-catalogs.html',
  styleUrl: './financing-catalogs.css'
})
export class FinancingCatalogs {

  // =====================================
  // TYPE DE SOURCE
  // =====================================

  readonly sourceForm = signal<FinancingSourceType>({
    labelFr: '',
    labelAr: '',
    attachedSources: 0
  });

  readonly sourceTypes = signal<FinancingSourceType[]>([
    {
      labelFr: 'Coopération',
      labelAr: 'تعاون',
      attachedSources: 1
    },
    {
      labelFr: 'Régional',
      labelAr: 'جهوي',
      attachedSources: 1
    },
    {
      labelFr: 'Fonds',
      labelAr: 'صندوق',
      attachedSources: 1
    },
    {
      labelFr: 'Subvention',
      labelAr: 'منحة',
      attachedSources: 1
    }
  ]);

  readonly sourceColumns: TableColumn[] = [
    { key: 'labelFr', label: 'Type de source - FR' },
    { key: 'labelAr', label: 'Type de source - AR' },
    { key: 'attachedSources', label: 'Sources rattachées' }
  ];

  updateSourceField(
    field: 'labelFr' | 'labelAr',
    value: string
  ): void {
    this.sourceForm.update(current => ({
      ...current,
      [field]: value
    }));
  }

  // =====================================
  // TYPE DE LIGNE DE FINANCEMENT
  // =====================================

  readonly lineForm = signal<FinancingLineType>({
    labelFr: '',
    labelAr: ''
  });

  readonly lineTypes = signal<FinancingLineType[]>([
    {
      labelFr: 'Remboursable',
      labelAr: 'قابل للاسترجاع'
    },
    {
      labelFr: 'Non remboursable',
      labelAr: 'غير قابل للاسترجاع'
    }
  ]);

  updateLineField(
    field: 'labelFr' | 'labelAr',
    value: string
  ): void {
    this.lineForm.update(current => ({
      ...current,
      [field]: value
    }));
  }

  // =====================================
  // RÈGLE DE BAILLEUR
  // =====================================

  readonly ruleForm = signal<FunderRule>({
    labelFr: '',
    labelAr: ''
  });

  readonly funderRules = signal<FunderRule[]>([
    {
      labelFr: 'Remboursement sans intérêts',
      labelAr: 'استرجاع بدون فوائد'
    }
  ]);

  updateRuleField(
    field: 'labelFr' | 'labelAr',
    value: string
  ): void {
    this.ruleForm.update(current => ({
      ...current,
      [field]: value
    }));
  }

  // =====================================
  // ENREGISTREMENT TYPE DE SOURCE
  // =====================================

  saveSource(): void {
    const value = this.sourceForm();

    if (!value.labelFr.trim() || !value.labelAr.trim()) {
      return;
    }

    const exists = this.sourceTypes().some(
      item =>
        item.labelFr.toLowerCase() === value.labelFr.trim().toLowerCase()
    );

    if (exists) {
      return;
    }

    this.sourceTypes.update(items => [
      ...items,
      {
        labelFr: value.labelFr.trim(),
        labelAr: value.labelAr.trim(),
        attachedSources: 0
      }
    ]);

    this.sourceForm.set({
      labelFr: '',
      labelAr: '',
      attachedSources: 0
    });
  }

  // =====================================
  // ENREGISTREMENT TYPE DE LIGNE
  // =====================================

  saveLine(): void {
    const value = this.lineForm();

    if (!value.labelFr.trim() || !value.labelAr.trim()) {
      return;
    }

    const exists = this.lineTypes().some(
      item =>
        item.labelFr.toLowerCase() === value.labelFr.trim().toLowerCase()
    );

    if (exists) {
      return;
    }

    this.lineTypes.update(items => [
      ...items,
      {
        labelFr: value.labelFr.trim(),
        labelAr: value.labelAr.trim()
      }
    ]);

    this.lineForm.set({
      labelFr: '',
      labelAr: ''
    });
  }

  // =====================================
  // ENREGISTREMENT RÈGLE DE BAILLEUR
  // =====================================

  saveRule(): void {
    const value = this.ruleForm();

    if (!value.labelFr.trim() || !value.labelAr.trim()) {
      return;
    }

    const exists = this.funderRules().some(
      item =>
        item.labelFr.toLowerCase() === value.labelFr.trim().toLowerCase()
    );

    if (exists) {
      return;
    }

    this.funderRules.update(items => [
      ...items,
      {
        labelFr: value.labelFr.trim(),
        labelAr: value.labelAr.trim()
      }
    ]);

    this.ruleForm.set({
      labelFr: '',
      labelAr: ''
    });
  }

  // =====================================
  // ENREGISTRER
  // =====================================

  save(): void {
    this.saveSource();
    this.saveLine();
    this.saveRule();
  }

  // =====================================
  // ANNULER
  // =====================================

  cancel(): void {
    this.sourceForm.set({
      labelFr: '',
      labelAr: '',
      attachedSources: 0
    });

    this.lineForm.set({
      labelFr: '',
      labelAr: ''
    });

    this.ruleForm.set({
      labelFr: '',
      labelAr: ''
    });
  }
}
