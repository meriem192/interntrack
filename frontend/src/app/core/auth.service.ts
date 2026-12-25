import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { AuthUser } from './models';

export const TOKEN_KEY = 'interntrack_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  /** Utilisateur connecté (null si personne). Les composants le lisent avec auth.user(). */
  readonly user = signal<AuthUser | null>(null);
  readonly isLoggedIn = computed(() => this.user() !== null);

  // TODO US-01 (Meriem) : appeler POST /auth/login, enregistrer le token dans localStorage
  // (clé TOKEN_KEY), puis mettre à jour user.
  login(email: string, password: string): Observable<AuthUser> {
    void [email, password, this.http];
    return throwError(() => new Error('login non implémenté (US-01)'));
  }

  // TODO US-01 (Meriem) : register(payload), restoreSession() au démarrage (GET /users/me).

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.user.set(null);
  }
}
