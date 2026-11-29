
import { Component, input, output, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import {
  LucideDynamicIcon,
  provideLucideIcons,
  LucidePanelLeft,
  LucideStar,
  LucideSearch,
  LucideSun,
  LucideHistory,
  LucideBell,
  LucideUser,
  LucideLogOut,
  LucideChevronDown,
} from '@lucide/angular';

import { AppButton } from '../app-button/app-button';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [
    LucideDynamicIcon,
    RouterLink,
    AppButton,
  ],
  providers: [
    provideLucideIcons(
      LucidePanelLeft,
      LucideStar,
      LucideSearch,
      LucideSun,
      LucideHistory,
      LucideBell,
      LucideUser,
      LucideLogOut,
      LucideChevronDown
    ),
  ],
  templateUrl: './topbar.html',
  styleUrl: './topbar.css',
})
export class Topbar {
  readonly breadcrumb = input('Pilotage / Tableau de bord');

  readonly profileMenuOpen = signal(false);

  readonly logoutRequested = output<void>();

  toggleProfileMenu(): void {
    this.profileMenuOpen.update(value => !value);
  }

  closeProfileMenu(): void {
    this.profileMenuOpen.set(false);
  }


  constructor(
  private readonly router: Router,
  private readonly authService: AuthService
) {}

logout(): void {
  this.closeProfileMenu();
  this.authService.logout();
  this.router.navigate(['/auth/login']);
}
}
