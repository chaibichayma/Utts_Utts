
import { Component, input, output } from '@angular/core';
import { AppButton } from '../app-button/app-button';

@Component({
  selector: 'app-confirmation-dialog',
  standalone: true,
  imports: [AppButton],
  templateUrl: './confirmation-dialog.html',
  styleUrl: './confirmation-dialog.css',
})
export class ConfirmationDialog {

  readonly visible = input(false);

  readonly title = input('Confirmer cette action ?');
  readonly message = input('');

  readonly itemTitle = input('');
  readonly itemName = input('');
  readonly itemMeta = input('');

  readonly confirmLabel = input('Confirmer');
  readonly cancelLabel = input('Annuler');

  readonly variant = input<'danger' | 'primary'>('primary');

  readonly confirmed = output<void>();
  readonly cancelled = output<void>();

  confirm(): void {
    this.confirmed.emit();
  }

  cancel(): void {
    this.cancelled.emit();
  }
}
