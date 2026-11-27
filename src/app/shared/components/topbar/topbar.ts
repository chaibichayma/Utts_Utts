
import { Component, input } from '@angular/core';

import {
  LucideDynamicIcon,
  provideLucideIcons,
  LucidePanelLeft,
  LucideStar,
  LucideSearch,
  LucideSun,
  LucideHistory,
  LucideBell,
} from '@lucide/angular';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [LucideDynamicIcon],
  providers: [
    provideLucideIcons(
      LucidePanelLeft,
      LucideStar,
      LucideSearch,
      LucideSun,
      LucideHistory,
      LucideBell
    ),
  ],
  templateUrl: './topbar.html',
  styleUrl: './topbar.css',
})
export class Topbar {
  readonly breadcrumb = input('Pilotage / Recherche par CIN');
}
