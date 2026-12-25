// Types partagés avec l'API (à compléter au fil des sprints).
export type Role = 'STUDENT' | 'COMPANY' | 'ADMIN';

export interface AuthUser {
  id: string;
  email: string;
  role: Role;
}

// Réponse de POST /auth/login et POST /auth/register
export interface AuthResponse {
  user: AuthUser;
  accessToken: string;
}

// Le backend n'accepte que les champs utiles à chaque rôle (forbidNonWhitelisted).
export type RegisterPayload =
  | { role: 'STUDENT'; email: string; password: string; firstName: string; lastName: string }
  | { role: 'COMPANY'; email: string; password: string; companyName: string };

export type ApplicationStatus =
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'SHORTLISTED'
  | 'INTERVIEW'
  | 'ACCEPTED'
  | 'REJECTED'
  | 'WITHDRAWN';

export interface Paginated<T> {
  data: T[];
  meta: { page: number; limit: number; total: number; totalPages: number };
}
