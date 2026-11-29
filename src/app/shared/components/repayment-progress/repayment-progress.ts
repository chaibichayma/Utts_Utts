
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-repayment-progress',
  standalone: true,
  templateUrl: './repayment-progress.html',
  styleUrl: './repayment-progress.css',
})
export class RepaymentProgress {

  // Pourcentage de remplissage de la barre
  readonly value = input<number | null>(null);

  // Libellé à gauche
  readonly note = input('');

  // Valeur affichée à droite
  readonly displayValue = input<number | string | null>(null);

  // Suffixe : % par défaut
  readonly suffix = input('%');

  // Couleur personnalisable
  readonly barColor = input('#285642');

  // Largeur personnalisable
  readonly barWidth = input('100%');
  readonly maxWidth = input('100%');

  // Taille de la composante
  readonly size = input<'normal' | 'compact'>('normal');
  readonly showHeader = input(true);
}
