
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-wizard-stepper',
  standalone: true,
  templateUrl: './wizard-stepper.html',
  styleUrl: './wizard-stepper.css',
})
export class WizardStepper {
  readonly steps = input.required<string[]>();
  readonly currentStep = input(1);
}
