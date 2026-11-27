
import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-profile-header',
  standalone: true,
  templateUrl: './profile-header.html',
  styleUrl: './profile-header.css',
})
export class ProfileHeader {
  readonly name = input.required<string>();
  readonly cin = input('');
  readonly subtitle = input('');
  readonly status = input('Suivi');
  readonly initials = input('');

  readonly displayedInitials = computed(() => {
    if (this.initials()) return this.initials();

    return this.name()
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map(part => part.charAt(0).toUpperCase())
      .join('');
  });
}
