
import { Component, input, output } from '@angular/core';
import { NotificationItem } from '../notification-item/notification-item';
import { NotificationGroupData, NotificationItemData } from '../../../../core/models/notification.model';


@Component({
  selector: 'app-notification-group',
  standalone: true,
  imports: [NotificationItem],
  templateUrl: './notification-group.html',
  styleUrl: './notification-group.css',
})
export class NotificationGroup {
  readonly group = input.required<NotificationGroupData>();

  readonly notificationOpen = output<NotificationItemData>();

  onNotificationOpen(item: NotificationItemData): void {
    this.notificationOpen.emit(item);
  }
}
