import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { Role } from './models';
import { homePathFor } from './roles';

// Protège une route : il faut être connecté, et avoir un des rôles listés dans data.roles.
// Exemple : { path: 'student', canActivate: [authGuard], data: { roles: ['STUDENT'] }, children: [...] }
export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const user = auth.user();

  // Non connecté : /login, en retenant la page demandée pour y revenir après connexion.
  if (!user) return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });

  // Connecté mais mauvais rôle : retour à l'accueil de son propre rôle.
  const roles = route.data['roles'] as Role[] | undefined;
  if (roles && !roles.includes(user.role)) return router.createUrlTree([homePathFor(user.role)]);
  return true;
};

// Pour /login et /register : inutile de les afficher à quelqu'un qui est déjà connecté.
export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const user = auth.user();
  return user ? router.createUrlTree([homePathFor(user.role)]) : true;
};
