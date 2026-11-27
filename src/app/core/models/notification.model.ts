
export type NotificationIcon =
  | 'calendar'
  | 'warning'
  | 'check'
  | 'clock'
  | 'edit'
  | 'info';

export type NotificationType =
  | 'echeance'
  | 'paiement'
  | 'dossier'
  | 'modification'
  | 'systeme';

export type NotificationGroupName =
  | 'Aujourd’hui'
  | 'Cette semaine'
  | 'Plus ancien';

export interface NotificationItemData {
  id: number;
  title: string;
  description: string;
  time: string;
  icon: NotificationIcon;
  unread: boolean;
  dossierRoute?: string;
}

export interface NotificationData extends NotificationItemData {
  group: NotificationGroupName;
  type: NotificationType;
}

export interface NotificationGroupData {
  name: NotificationGroupName;
  items: NotificationItemData[];
}
