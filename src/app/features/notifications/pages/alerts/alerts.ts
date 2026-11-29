
import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { AppButton } from '../../../../shared/components/app-button/app-button';
import { SelectField } from '../../../../shared/components/select-field/select-field';

import { NotificationGroup } from '../../components/notification-group/notification-group';

import {
  NotificationData,
  NotificationGroupData,
  NotificationGroupName,
  NotificationItemData,
  NotificationType
} from '../../../../core/models/notification.model';
import { InfoNote } from '../../../../shared/components/info-note/info-note';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';

@Component({
  selector: 'app-alerts',
  standalone: true,
  imports: [
    PageHeader,
    AppButton,
    SelectField,
    NotificationGroup,
    InfoNote,
    EmptyState,
  ],
  templateUrl: './alerts.html',
  styleUrl: './alerts.css',
})
export class Alerts {

  // ================================
  // FILTRES
  // ================================

  readonly activeTab = signal<'all' | 'unread'>('all');

  readonly selectedType = signal<string>('all');

  readonly notificationTypeOptions = [
    'all',
    'echeance',
    'paiement',
    'dossier',
    'modification',
    'systeme'
  ];

  // ================================
  // DONNÉES DES NOTIFICATIONS
  // ================================

  readonly notifications = signal<NotificationData[]>([
    {
      id: 1,
      title: 'Traite à régler dans une semaine',
      description:
        'Ahmed Ben Ali · Atelier de menuiserie · TR-2026-184 · 225 DT à régler le 17 octobre 2026.',
      time: '09:42',
      group: 'Aujourd’hui',
      type: 'echeance',
      icon: 'calendar',
      unread: true,
      dossierRoute: '/financing/applicants',
    },
    {
      id: 2,
      title: 'Échéance non honorée',
      description:
        'Fatma Trabelsi · Couture et retouches · Traite de 180 DT échue le 9 octobre 2026.',
      time: '08:30',
      group: 'Aujourd’hui',
      type: 'paiement',
      icon: 'warning',
      unread: true,
      dossierRoute: '/financing/applicants',
    },
    {
      id: 3,
      title: 'Dossier validé',
      description:
        'Ahmed Ben Ali · Atelier de menuiserie · Le financement BTS / UTSS a été validé.',
      time: '08:15',
      group: 'Aujourd’hui',
      type: 'dossier',
      icon: 'check',
      unread: true,
      dossierRoute: '/financing/applicants',
    },
    {
      id: 4,
      title: 'Dossier mis en attente',
      description:
        'Ahmed Ben Ali · Extension de l’atelier · Un justificatif de domicile est attendu.',
      time: '8 oct. · 14:20',
      group: 'Cette semaine',
      type: 'dossier',
      icon: 'clock',
      unread: true,
      dossierRoute: '/financing/applicants',
    },
    {
      id: 5,
      title: 'Demande de modification de données',
      description:
        'Sana Jebali · Élevage familial · Une nouvelle adresse et un numéro de téléphone sont à vérifier.',
      time: '7 oct. · 11:05',
      group: 'Cette semaine',
      type: 'modification',
      icon: 'edit',
      unread: false,
      dossierRoute: '/financing/applicants',
    },
    {
      id: 6,
      title: 'Alerte système : maintenance planifiée',
      description:
        'Une maintenance a été réalisée le 3 octobre, de 20:00 à 21:00. Tous les services sont disponibles.',
      time: '2 oct. · 16:00',
      group: 'Plus ancien',
      type: 'systeme',
      icon: 'info',
      unread: false,
    },
  ]);

  // ================================
  // COMPTEURS
  // ================================

  readonly totalCount = computed(() =>
    this.notifications().length
  );

  readonly unreadCount = computed(() =>
    this.notifications().filter(item => item.unread).length
  );

  // ================================
  // GROUPES FILTRÉS
  // ================================

  readonly groups = computed<NotificationGroupData[]>(() => {

    const groupNames: NotificationGroupName[] = [
      'Aujourd’hui',
      'Cette semaine',
      'Plus ancien'
    ];

    const activeTab = this.activeTab();
    const selectedType = this.selectedType();

    return groupNames
      .map(name => {

        const items: NotificationItemData[] =
          this.notifications().filter(item => {

            const matchesGroup = item.group === name;

            const matchesTab =
              activeTab === 'all' || item.unread;

            const matchesType =
              selectedType === 'all' ||
              item.type === selectedType;

            return matchesGroup && matchesTab && matchesType;
          });

        return {
          name,
          items
        };
      })
      .filter(group => group.items.length > 0);
  });

  // Dernière actualisation
readonly lastUpdated = signal(new Date());

// Message dynamique
readonly infoMessage = computed(() => {
  const total = this.totalCount();
  const unread = this.unreadCount();

  const formattedDate = new Intl.DateTimeFormat('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(this.lastUpdated());

  return `${total} notification${total > 1 ? 's' : ''} · ${unread} non lue${unread > 1 ? 's' : ''} · Dernière actualisation : aujourd’hui à ${formattedDate}`;
});

  // ================================
  // CONSTRUCTEUR
  // ================================

  constructor(
    private readonly router: Router
  ) {}

  // ================================
  // CHANGEMENT DES FILTRES
  // ================================

  setTab(tab: 'all' | 'unread'): void {
    this.activeTab.set(tab);
  }

  onTypeValueChange(value: string): void {
    this.selectedType.set(value);
  }

  goToDashboard(): void {
  this.router.navigateByUrl('/dashboard');
}

  // ================================
  // MARQUER UNE NOTIFICATION COMME LUE
  // ================================

  markAsRead(id: number): void {
  this.notifications.update(items =>
    items.map(item =>
      item.id === id
        ? { ...item, unread: false }
        : item
    )
  );

  this.lastUpdated.set(new Date());
}

markAllAsRead(): void {
  this.notifications.update(items =>
    items.map(item => ({
      ...item,
      unread: false
    }))
  );

  this.lastUpdated.set(new Date());
}

  // ================================
  // OUVRIR UNE NOTIFICATION
  // ================================

  openNotification(item: NotificationItemData): void {

    this.markAsRead(item.id);

    if (item.dossierRoute) {
      this.router.navigateByUrl(item.dossierRoute);
    }
  }
}
