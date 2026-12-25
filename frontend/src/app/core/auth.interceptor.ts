import { HttpInterceptorFn } from '@angular/common/http';
import { TOKEN_KEY } from './auth.service';

// Ajoute automatiquement le JWT à chaque requête HTTP.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem(TOKEN_KEY);
  const authReq = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
  // TODO US-01 (Meriem) : sur une erreur 401 (hors /auth/*), supprimer le token et rediriger vers /login.
  return next(authReq);
};
