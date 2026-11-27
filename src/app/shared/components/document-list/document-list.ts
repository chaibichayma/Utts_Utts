import { Component, input, output } from '@angular/core';

export interface DocumentItem {
  name: string;
  size: number;
  date: string;
  status: 'Envoyé' | 'Échec';
}

@Component({
  selector: 'app-document-list',
  standalone: true,
  templateUrl: './document-list.html',
  styleUrl: './document-list.css',
})
export class DocumentList {
  readonly documents = input<DocumentItem[]>([]);
  readonly title = input('Fichiers du dossier');

  readonly retry = output<DocumentItem>();
  readonly remove = output<DocumentItem>();
  readonly view = output<DocumentItem>();

  formatFileSize(size: number): string {
    if (size >= 1024 * 1024) {
      return (
        (size / (1024 * 1024)).toLocaleString('fr-FR', {
          maximumFractionDigits: 1,
        }) + ' Mo'
      );
    }

    return Math.round(size / 1024) + ' Ko';
  }
}