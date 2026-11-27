
import { Component, input, output } from '@angular/core';
import { NotificationItemData } from '../../../../core/models/notification.model';


@Component({
  selector: 'app-notification-item',
  standalone: true,
  templateUrl: './notification-item.html',
  styleUrl: './notification-item.css',
})
export class NotificationItem {
  readonly item = input.required<NotificationItemData>();

  readonly open = output<NotificationItemData>();

  openDossier(): void {
    if (this.item().dossierRoute) {
      this.open.emit(this.item());
    }
  }
}
