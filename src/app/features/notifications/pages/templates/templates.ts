import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppCard } from '../../../../shared/components/app-card/app-card';
import { SummaryHeader } from '../../../../shared/components/summary-header/summary-header';
import { SelectField } from '../../../../shared/components/select-field/select-field';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { AppButton } from '../../../../shared/components/app-button/app-button';

import { TableColumn } from '../../../../core/models/financing.model';
import { FormField } from '../../../../shared/components/form-field/form-field';

interface MessageTemplate {
  id: number;
  libelle: string;
  type: 'SMS' | 'Courriel';
  objet: string;
  expediteur: string;
  copie: string;
  texteFR: string;
  texteAR: string;
}

@Component({
  selector: 'app-templates',
  standalone: true,
  imports: [
    PageHeader,
    AppCard,
    SummaryHeader,
    SelectField,
    DataTable,
    AppButton,
    FormField,
  ],
  templateUrl: './templates.html',
  styleUrl: './templates.css',
})
export class Templates {

  // FORM FIELDS

  readonly selectedType = signal('SMS');
  readonly libelle = signal('Rappel de traite à J-7');
  readonly objet = signal('Rappel : traite à régler');
  readonly expediteur = signal('notifications@utss.tn');
  readonly copie = signal('suivi@utss.tn');

  readonly texteFR = signal(
    'Votre traite N° {numero} est à régler le {date}.'
  );

  readonly texteAR = signal(
    'يجب تسديد تسديد الكمبيالة عدد {numero} بتاريخ {date}.'
  );

  readonly typeOptions = [
    'SMS',
    'Courriel',
  ];

  // EXISTING TEMPLATES

  readonly templates = signal<MessageTemplate[]>([
    {
      id: 1,
      libelle: 'Rappel de traite à J-7',
      type: 'SMS',
      objet: '',
      expediteur: '',
      copie: '',
      texteFR: 'Votre traite N° {numero} est à régler le {date}.',
      texteAR: 'يجب تسديد الكمبيالة عدد {numero} بتاريخ {date}.',
    },
    {
      id: 2,
      libelle: 'Échéance impayée',
      type: 'SMS',
      objet: '',
      expediteur: '',
      copie: '',
      texteFR: 'Votre échéance N° {numero} est impayée.',
      texteAR: 'لم يتم تسديد القسط عدد {numero}.',
    },
    {
      id: 3,
      libelle: 'Convention à signer',
      type: 'Courriel',
      objet: 'Convention à signer',
      expediteur: 'notifications@utss.tn',
      copie: '',
      texteFR: 'Veuillez signer votre convention.',
      texteAR: 'يرجى إمضاء الاتفاقية الخاصة بكم.',
    },
  ]);

  readonly totalCount = computed(
    () => this.templates().length
  );

  // TABLE DATA

  readonly columns: TableColumn[] = [
    {
      key: 'libelle',
      label: 'LIBELLÉ',
      width: '25%',
      sortable: false,
    },
    {
      key: 'type',
      label: 'TYPE',
      width: '15%',
      sortable: false,
    },
    {
      key: 'objet',
      label: 'OBJET',
      width: '25%',
      sortable: false,
    },
    {
      key: 'expediteur',
      label: 'EXPÉDITEUR',
      width: '35%',
      sortable: false,
    },
  ];

  readonly tableRows = computed<object[]>(() =>
    this.templates().map(template => ({
      id: template.id,
      libelle: template.libelle,
      type: template.type,
      objet: template.objet || '—',
      expediteur: template.expediteur || '—',
    }))
  );

  constructor(private readonly router: Router) {}

  // FORM EVENTS

  onTypeChange(value: string): void {
    this.selectedType.set(value);
  }

  // SAVE TEMPLATE

  saveTemplate(): void {
    const libelle = this.libelle().trim();

    if (!libelle || !this.texteFR().trim() || !this.texteAR().trim()) {
      return;
    }

    const newTemplate: MessageTemplate = {
      id: Date.now(),
      libelle,
      type: this.selectedType() as 'SMS' | 'Courriel',
      objet: this.objet().trim(),
      expediteur: this.expediteur().trim(),
      copie: this.copie().trim(),
      texteFR: this.texteFR().trim(),
      texteAR: this.texteAR().trim(),
    };

    this.templates.update(templates => [
      ...templates,
      newTemplate,
    ]);
  }

  // CANCEL

  cancel(): void {
    this.router.navigateByUrl('/notifications');
  }
}