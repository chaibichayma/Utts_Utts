
import { Component, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import {
  LucideChartPie,
  LucideFlag,
  LucideLayers,
  LucideUsers,
  LucideFolder,
  LucideClipboardCheck,
  LucideFileText,
  LucideMapPin,
  LucideCreditCard,
  LucideScale,
  LucideFiles,
  LucideShield,
  LucideBell,
  LucideChevronDown,
  LucideChevronRight,
} from '@lucide/angular';

import { NavigationItem } from '../../../core/models/navigation-item.model';

@Component({
  selector: 'app-sidebar-item',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    LucideChartPie,
    LucideFlag,
    LucideLayers,
    LucideUsers,
    LucideFolder,
    LucideClipboardCheck,
    LucideFileText,
    LucideMapPin,
    LucideCreditCard,
    LucideScale,
    LucideFiles,
    LucideShield,
    LucideBell,
    LucideChevronDown,
    LucideChevronRight,
  ],
  templateUrl: './sidebar-item.html',
  styleUrl: './sidebar-item.css',
})
export class SidebarItem {
  readonly item = input.required<NavigationItem>();
  readonly collapsed = input(false);
  readonly expanded = signal(false);

  get hasChildren(): boolean {
    return !!this.item().children?.length;
  }

  toggle(): void {
    this.expanded.update(value => !value);
  }
}
