import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="topbar">
      <strong>InternTrack</strong>
      <nav class="nav">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Offres</a>
        <!-- TODO : liens selon le rôle (étudiant, entreprise, admin) et cloche de notifications (US-13) -->
      </nav>
      <span class="topbar-right">
        @if (auth.user(); as user) {
          <span class="muted">{{ user.email }}</span>
          <button class="btn btn-secondary" (click)="logout()">Déconnexion</button>
        } @else {
          <a routerLink="/login">Connexion</a>
          <a routerLink="/register">Inscription</a>
        }
      </span>
    </header>
    <main class="page">
      <router-outlet />
    </main>
  `,
})
export class Layout {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
