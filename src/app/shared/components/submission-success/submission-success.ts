import { Component, input } from '@angular/core';

export interface SuccessStep {
  title: string;
  description: string;
}

@Component({
  selector: 'app-submission-success',
  standalone: true,
  templateUrl: './submission-success.html',
  styleUrl: './submission-success.css',
})
export class SubmissionSuccess {
  title = input<string>('Opération réussie !');

  description = input<string>(
    'Votre demande a été enregistrée avec succès.'
  );

  reference = input<string>('');

  referenceLabel = input<string>('Référence du dossier');

  nextStepsTitle = input<string>('Prochaines étapes');

  nextSteps = input<SuccessStep[]>([]);

  showReference = input<boolean>(true);
}