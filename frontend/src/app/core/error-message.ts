import { HttpErrorResponse } from '@angular/common/http';

// Extrait un message lisible d'une erreur de l'API NestJS.
// La validation renvoie un tableau de messages ; les autres erreurs, une chaîne.
export function getErrorMessage(error: unknown, fallback = 'Une erreur est survenue. Réessayez.'): string {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) return "Impossible de joindre le serveur. Vérifiez que l'API est démarrée.";
    const message: unknown = error.error?.message;
    if (Array.isArray(message)) return message.join(' · ');
    if (typeof message === 'string') return message;
  }
  return fallback;
}
