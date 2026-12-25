# InternTrack

Plateforme de recrutement de stagiaires (étudiants, entreprises, administration) – projet final NestJS.
Stack : **NestJS + Prisma + MongoDB** (backend), **Angular** (frontend).

```
interntrack/
  backend/    API NestJS + Prisma + MongoDB
  frontend/   Angular
  docs/       conception, répartition des tâches
```

Démarrage : voir `backend/README.md` puis `frontend/README.md`.

## Méthode de travail
- Une **issue GitHub par user story** (US-xx), rangée dans le milestone du sprint.
- Une **branche par US**, créée depuis `main` : `feature/US-05-offers`.
- **Commits** : `type(portée): description (US-xx)` — ex. `feat(offers): add create offer endpoint (US-05)`.
- **Pull request** vers `main`, relue et approuvée par l'autre membre, avec `Closes #<numéro>`. Fusion par « merge commit » (pas de squash).
- `main` est protégée (pas de push direct). Fin de sprint : tag `v0.N.0` sur `main`.
# interntrack
