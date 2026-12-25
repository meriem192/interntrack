import { Role } from './models';

// Page d'accueil de chaque rôle après connexion.
export function homePathFor(role: Role): string {
  switch (role) {
    case 'STUDENT':
      return '/student/profile';
    case 'COMPANY':
      return '/company/profile';
    case 'ADMIN':
      return '/admin/companies';
  }
}
