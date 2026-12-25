import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { Role } from '../core/models';

interface NavItem {
  to: string;
  label: string;
}

// Liens de navigation propres à chaque rôle (les pages sont ajoutées sprint par sprint).
const NAV_BY_ROLE: Record<Role, NavItem[]> = {
  STUDENT: [
    { to: '/student/profile', label: 'Mon profil' },
    { to: '/student/cvs', label: 'Mes CV' },
    { to: '/student/applications', label: 'Mes candidatures' },
  ],
  COMPANY: [
    { to: '/company/profile', label: 'Mon entreprise' },
    { to: '/company/offers', label: 'Mes offres' },
  ],
  ADMIN: [
    { to: '/admin/companies', label: 'Entreprises' },
    { to: '/admin/moderation', label: 'Modération' },
  ],
};

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="topbar">
      <strong>InternTrack</strong>
      <nav class="nav">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Offres</a>
        @for (item of navItems(); track item.to) {
          <a [routerLink]="item.to" routerLinkActive="active">{{ item.label }}</a>
        }
        <!-- TODO US-13 : cloche de notifications -->
      </nav>
      <span class="topbar-right">
        @if (auth.user(); as user) {
          <span class="muted">{{ user.email }}</span>
          <button class="btn btn-secondary" (click)="logout()">Déconnexion</button>
        } @else {
          <a routerLink="/login" routerLinkActive="active">Connexion</a>
          <a routerLink="/register" routerLinkActive="active">Inscription</a>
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

  protected readonly navItems = computed(() => {
    const user = this.auth.user();
    return user ? NAV_BY_ROLE[user.role] : [];
  });

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
