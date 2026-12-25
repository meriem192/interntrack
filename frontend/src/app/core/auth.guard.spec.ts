import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { authGuard } from './auth.guard';
import { AuthService } from './auth.service';

function run(roles?: string[]) {
  const route = { data: roles ? { roles } : {} } as unknown as ActivatedRouteSnapshot;
  return TestBed.runInInjectionContext(() => authGuard(route, {} as RouterStateSnapshot));
}

describe('authGuard', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient()] });
  });

  it('redirige vers /login quand personne n’est connecté', () => {
    const result = run(['STUDENT']) as UrlTree;
    expect(TestBed.inject(Router).serializeUrl(result)).toBe('/login');
  });

  it('autorise un utilisateur avec le bon rôle', () => {
    TestBed.inject(AuthService).user.set({ id: '1', email: 'a@b.c', role: 'STUDENT' });
    expect(run(['STUDENT'])).toBe(true);
  });

  it('renvoie à l’accueil un utilisateur avec le mauvais rôle', () => {
    TestBed.inject(AuthService).user.set({ id: '1', email: 'a@b.c', role: 'STUDENT' });
    const result = run(['ADMIN']) as UrlTree;
    expect(TestBed.inject(Router).serializeUrl(result)).toBe('/');
  });
});
