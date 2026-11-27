import { Component, input } from '@angular/core';

@Component({
  selector: 'app-wizard-header',
  standalone: true,
  templateUrl: './wizard-header.html',
  styleUrl: './wizard-header.css',
})
export class WizardHeader {
  readonly title = input.required<string>();
  readonly description = input('');
  readonly currentStep = input(1);
  readonly totalSteps = input(8);
  readonly status = input('Brouillon');
}