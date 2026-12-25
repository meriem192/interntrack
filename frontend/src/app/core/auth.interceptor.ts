import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService, TOKEN_KEY } from './auth.service';

// 1) Ajoute le JWT à chaque requête. 2) Sur une 401 pendant une session ouverte
// (token expiré, compte désactivé), déconnecte l'utilisateur et le renvoie vers /login.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const token = localStorage.getItem(TOKEN_KEY);
  const authReq = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(authReq).pipe(
    catchError((error: unknown) => {
      const isCredentialsCall = req.url.includes('/auth/'); // 401 = mauvais identifiants, pas une session expirée
      if (error instanceof HttpErrorResponse && error.status === 401 && !isCredentialsCall && auth.user()) {
        auth.logout();
        router.navigate(['/login'], { queryParams: { returnUrl: router.url } });
      }
      return throwError(() => error);
    }),
  );
};
