import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree, provideRouter } from '@angular/router';
import { authGuard, guestGuard } from './auth.guard';
import { AuthService } from './auth.service';

function runAuthGuard(roles: string[] | undefined, url = '/student/cvs') {
  const route = { data: roles ? { roles } : {} } as unknown as ActivatedRouteSnapshot;
  const state = { url } as RouterStateSnapshot;
  return TestBed.runInInjectionContext(() => authGuard(route, state));
}

describe('guards', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient()] });
  });
  const serialize = (tree: unknown) => TestBed.inject(Router).serializeUrl(tree as UrlTree);

  it('authGuard : redirige vers /login en retenant la page demandée', () => {
    expect(serialize(runAuthGuard(['STUDENT']))).toBe('/login?returnUrl=%2Fstudent%2Fcvs');
  });

  it('authGuard : autorise un utilisateur avec le bon rôle', () => {
    TestBed.inject(AuthService).user.set({ id: '1', email: 'a@b.c', role: 'STUDENT' });
    expect(runAuthGuard(['STUDENT'])).toBe(true);
  });

  it('authGuard : renvoie un mauvais rôle vers l’accueil de son rôle', () => {
    TestBed.inject(AuthService).user.set({ id: '1', email: 'a@b.c', role: 'STUDENT' });
    expect(serialize(runAuthGuard(['ADMIN']))).toBe('/student/profile');
  });

  it('guestGuard : laisse passer un visiteur, renvoie un connecté vers son accueil', () => {
    const run = () => TestBed.runInInjectionContext(() => guestGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot));
    expect(run()).toBe(true);
    TestBed.inject(AuthService).user.set({ id: '1', email: 'a@b.c', role: 'COMPANY' });
    expect(serialize(run())).toBe('/company/profile');
  });
});
