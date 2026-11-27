import { Component, input, output } from '@angular/core';
import { AppButton } from '../app-button/app-button';

@Component({
  selector: 'app-wizard-navigation',
  standalone: true,
  imports: [AppButton],
  templateUrl: './wizard-navigation.html',
  styleUrl: './wizard-navigation.css',
})
export class WizardNavigation {
  readonly currentStep = input.required<number>();
  readonly totalSteps = input(8);
  readonly canContinue = input(true);

  readonly previous = output<void>();
  readonly next = output<void>();
  readonly saveDraft = output<void>();
  readonly submit = output<void>();
}