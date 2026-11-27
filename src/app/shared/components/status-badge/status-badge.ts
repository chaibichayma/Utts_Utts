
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

      // Vert : statuts positifs
      case 'accordé':
      case 'gouvernorat : sfax':
      case 'ouverte':
      case 'ouvert':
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

      // Orange : statuts en attente
      case 'en attente':
      case 'en étude':
      case 'brouillon':
      case 'reportée':
      case 'à confirmer':
      case 'planifié':
      case 'en cours':
      case 'recouvrement':
      case 'partielle':
        return 'warning';

      // Rouge : statuts problématiques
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

      case 'sans effet':
        return 'pink';

      // Gris/bleu : statuts clôturés ou inactifs
      case 'clôturé':
      case 'clôturée':
      case 'inactive':
      case 'inactif':
      case 'archivé':
      case 'archivée':
      case 'planifiée':
      case 'à venir':
        return 'neutral';


      case 'suivi':
        return 'followed';

      case 'envoyé':
        return 'sent';

      case 'échec':
        return 'failed';

      default:
        return 'default';
    }
  });
}
