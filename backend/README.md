# InternTrack – Backend (NestJS + Prisma + MongoDB)

## Prérequis (Windows)
Node.js 22 LTS · Git · un compte MongoDB Atlas (gratuit) ou MongoDB installé en replica set · VS Code

## Installation
```powershell
npm install
copy .env.example .env      # puis modifiez DATABASE_URL (Atlas) et JWT_SECRET
npx prisma db push          # crée les collections et les index dans MongoDB
npm run db:seed             # admin + référentiel de compétences
npm run start:dev           # API : http://localhost:3000  |  Swagger : http://localhost:3000/api
```
Vérification : http://localhost:3000/health → `{"status":"ok","database":"up"}`.

## MongoDB et Prisma : à retenir
- Pas de `prisma migrate` avec MongoDB : après chaque modification de `schema.prisma`, lancez `npx prisma db push`.
- Les identifiants sont des `ObjectId` (affichés comme des chaînes de 24 caractères).
- Prisma a besoin d'un MongoDB en **replica set** (transactions) : Atlas l'est par défaut.
- Un seul membre modifie `schema.prisma` à la fois ; l'autre fait `git pull` puis `npx prisma db push`.

## Scripts
| Commande | Rôle |
|---|---|
| `npm run start:dev` | API en mode surveillance |
| `npx prisma db push` | Synchronise le schéma avec la base |
| `npm run db:seed` | Insère l'admin et les compétences |
| `npm run db:studio` | Interface graphique de la base (Prisma Studio) |
| `npm test` / `npm run test:e2e` | Tests unitaires / e2e |
