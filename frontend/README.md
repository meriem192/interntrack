# InternTrack – Frontend (Angular)

## Prérequis
Node.js **22.22.3 ou plus récent** (ou 24 LTS) : vérifiez avec `node -v`. Angular CLI est installé avec le projet, pas besoin de l'installer globalement.

## Installation
```powershell
npm install
npm start                  # http://localhost:4200
```
L'adresse de l'API se règle dans `src/environments/environment.ts` (`apiUrl`, par défaut http://localhost:3000).
La page http://localhost:4200/status vérifie que le front joint l'API et que l'API joint MongoDB.

## Commandes utiles
| Commande | Rôle |
|---|---|
| `npm start` | Serveur de développement (rechargement automatique) |
| `npm run build` | Compilation de production |
| `npm test` | Tests unitaires (Vitest) |
| `npx ng generate component pages/student/ma-page` | Créer un composant |
| `npx ng generate service core/offers` | Créer un service |

## Structure
`src/app/core` (modèles, AuthService, authGuard, authInterceptor) · `src/app/layout` (barre de navigation) · `src/app/shared` (composants réutilisables) · `src/app/pages/{public,student,company,admin,shared}` · `src/app/app.routes.ts` (routes, chargées à la demande et protégées par rôle)

Chaque page est un squelette à compléter pendant le sprint de sa user story (voir `docs/`).
