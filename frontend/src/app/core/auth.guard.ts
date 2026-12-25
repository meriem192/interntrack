import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { Role } from './models';

// Protège une route : il faut être connecté, et avoir un des rôles listés dans data.roles.
// Exemple : { path: 'student', canActivate: [authGuard], data: { roles: ['STUDENT'] }, children: [...] }
export const authGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const user = auth.user();

  if (!user) return router.createUrlTree(['/login']);

  const roles = route.data['roles'] as Role[] | undefined;
  if (roles && !roles.includes(user.role)) return router.createUrlTree(['/']);
  return true;
};
