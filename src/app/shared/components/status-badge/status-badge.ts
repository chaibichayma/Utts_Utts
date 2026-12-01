
import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  templateUrl: './status-badge.html',
  styleUrl: './status-badge.css',
})
export class StatusBadge {
  readonly status = input.required<string>();

  readonly statusClass = computed(() => {
    switch (this.status().toLowerCase().trim()) {

      case 'accordé':
      case 'validé':
      case 'validée':
      case 'confirmé':
      case 'confirmée':
      case 'active':
      case 'actif':
      case 'terminé':
      case 'terminée':
      case 'effectuée':
      case 'effectuee':
      case 'payé':
      case 'payée':
        return 'success';

      case 'en étude':
        return 'info';

      case 'en attente':
      case 'brouillon':
      case 'reportée':
      case 'à confirmer':
      case 'planifié':
      case 'en cours':
      case 'partielle':
        return 'warning';

      case 'refusé':
      case 'refusée':
      case 'rejeté':
      case 'rejetée':
      case 'annulé':
      case 'annulée':
      case 'impayé':
      case 'impayée':
      case 'en retard':
        return 'danger';

      case 'retourné':
      case 'retournée':
        return 'returned';

      case 'recouvrement':
        return 'recovery';

      case 'saisi':
        return 'submitted';

      case 'suivi':
        return 'followed';

      case 'clôturé':
      case 'clôturée':
      case 'inactive':
      case 'inactif':
      case 'archivé':
      case 'archivée':
      case 'planifiée':
      case 'à venir':
        return 'neutral';

      case 'sans effet':
        return 'pink';

      case 'envoyé':
        return 'sent';

      case 'échec':
        return 'failed';

      default:
        return 'default';
    }
  });
}
