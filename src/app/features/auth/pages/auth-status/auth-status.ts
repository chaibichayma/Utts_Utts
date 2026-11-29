
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { AppButton } from '../../../../shared/components/app-button/app-button';
import { AuthHeader } from '../../components/auth-header/auth-header';

interface StatusContent {
  title: string;
  description: string;
  badge: string;
  noteTitle: string;
  noteMessage: string;
  buttonLabel: string;
  noteType: 'success' | 'info' | 'warning' | 'error';
}

@Component({
  selector: 'app-auth-status',
  standalone: true,
  imports: [AppButton, RouterLink, AuthHeader],
  templateUrl: './auth-status.html',
  styleUrl: './auth-status.css',
})
export class AuthStatus {
  private readonly route = inject(ActivatedRoute);

  private readonly contents: Record<string, StatusContent> = {
    'email-sent': {
      title: 'Email envoyé',
      description: 'Consultez votre messagerie pour réinitialiser votre mot de passe.',
      badge: 'Lien envoyé',
      noteTitle: 'Vérifiez votre boîte de réception',
      noteMessage: 'Si cette adresse est associée à un compte UTSS, vous recevrez un email contenant le lien de réinitialisation.',
      buttonLabel: 'Retour à la connexion',
      noteType: 'info',
    },
    'password-changed': {
      title: 'Mot de passe modifié',
      description: 'Votre nouveau mot de passe a été enregistré avec succès.',
      badge: 'Modification réussie',
      noteTitle: 'Vous pouvez vous connecter',
      noteMessage: 'Utilisez désormais votre nouveau mot de passe pour accéder à votre espace UTSS.',
      buttonLabel: 'Se connecter',
      noteType: 'success',
    },
    'login-success': {
      title: 'Connexion réussie',
      description: 'Bienvenue dans votre espace de gestion UTSS.',
      badge: 'Authentification réussie',
      noteTitle: 'Accès autorisé',
      noteMessage: 'Votre espace de gestion est prêt.',
      buttonLabel: 'Ouvrir le tableau de bord',
      noteType: 'success',
    },
    'account-locked': {
      title: 'Compte verrouillé',
      description: 'La connexion à votre compte est actuellement bloquée.',
      badge: 'Connexion bloquée',
      noteTitle: 'Contactez votre administrateur UTSS',
      noteMessage: 'Demandez la vérification de votre compte et la marche à suivre pour rétablir votre accès.',
      buttonLabel: 'Retour à la connexion',
      noteType: 'warning',
    },
    'session-expired': {
      title: 'Session expirée',
      description: 'Votre session n’est plus active. Connectez-vous à nouveau pour continuer.',
      badge: 'Reconnexion nécessaire',
      noteTitle: 'Votre espace reste protégé',
      noteMessage: 'Pour reprendre votre travail dans l’espace de gestion UTSS, identifiez-vous à nouveau.',
      buttonLabel: 'Se reconnecter',
      noteType: 'info',
    },
    'access-denied': {
      title: 'Accès refusé',
      description: 'Votre profil ne dispose pas des droits nécessaires pour consulter cette page.',
      badge: 'Droits insuffisants',
      noteTitle: 'Une autorisation est nécessaire',
      noteMessage: 'Si cet accès est nécessaire à votre mission, contactez votre administrateur UTSS pour vérifier les droits de votre profil.',
      buttonLabel: 'Retour au tableau de bord',
      noteType: 'error',
    },
  };

  readonly status = computed(() => {
    const key = this.route.snapshot.data['status'] as string;
    return this.contents[key] ?? this.contents['email-sent'];
  });

  readonly statusKey = computed(
    () => this.route.snapshot.data['status'] as string
  );

  readonly noteClass = computed(
    () => `note-${this.status().noteType}`
  );

  get targetRoute(): string {
    return this.statusKey() === 'login-success' ? '/dashboard' : '/auth/login';
  }
}
