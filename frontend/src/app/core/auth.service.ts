import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, firstValueFrom, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthResponse, AuthUser, RegisterPayload } from './models';

export const TOKEN_KEY = 'interntrack_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly api = environment.apiUrl;

  /** Utilisateur connecté (null si personne). Les composants le lisent avec auth.user(). */
  readonly user = signal<AuthUser | null>(null);
  readonly isLoggedIn = computed(() => this.user() !== null);

  login(email: string, password: string): Observable<AuthUser> {
    return this.http
      .post<AuthResponse>(`${this.api}/auth/login`, { email, password })
      .pipe(map((response) => this.startSession(response)));
  }

  register(payload: RegisterPayload): Observable<AuthUser> {
    return this.http
      .post<AuthResponse>(`${this.api}/auth/register`, payload)
      .pipe(map((response) => this.startSession(response)));
  }

  /**
   * Appelée une fois au démarrage de l'application (voir app.config.ts) :
   * s'il y a un token, on demande à l'API qui est connecté.
   */
  async restoreSession(): Promise<void> {
    if (localStorage.getItem(TOKEN_KEY) === null) return;
    try {
      const me = await firstValueFrom(this.http.get<AuthUser>(`${this.api}/users/me`));
      this.user.set({ id: me.id, email: me.email, role: me.role });
    } catch (error) {
      // Token invalide ou expiré : on le supprime. Si l'API est simplement injoignable, on le garde.
      if (error instanceof HttpErrorResponse && error.status === 401) {
        localStorage.removeItem(TOKEN_KEY);
      }
    }
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.user.set(null);
  }

  private startSession({ user, accessToken }: AuthResponse): AuthUser {
    localStorage.setItem(TOKEN_KEY, accessToken);
    this.user.set(user);
    return user;
  }
}
