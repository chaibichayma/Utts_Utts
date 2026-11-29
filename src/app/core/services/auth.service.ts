
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  readonly isAuthenticated = signal(false);

  logout(): void {
    this.isAuthenticated.set(false);

    // À compléter avec la suppression du token
    // et la déconnexion réelle via le backend.
  }

  loginSuccess(): void {
    this.isAuthenticated.set(true);
  }
}
