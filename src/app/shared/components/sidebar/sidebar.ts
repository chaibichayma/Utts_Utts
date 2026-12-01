
import { Component, signal } from '@angular/core';
import { SidebarItem } from '../sidebar-item/sidebar-item';
import { NAVIGATION_ITEMS } from '../../../core/config/navigation.config';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [SidebarItem],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  readonly navigationItems = NAVIGATION_ITEMS;

  readonly collapsed = signal(false);
  readonly mobileOpen = signal(false);

  toggleSidebar(): void {
    this.collapsed.update(value => !value);
  }

  toggleMobileSidebar(): void {
    this.mobileOpen.update(value => !value);
  }

  closeMobileSidebar(): void {
    this.mobileOpen.set(false);
  }
}
