import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../environments/environment';
import { AuthService, TOKEN_KEY } from './auth.service';

const API = environment.apiUrl;
const STUDENT = { id: '1', email: 'a@b.c', role: 'STUDENT' };

describe('AuthService', () => {
  let service: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it('login : enregistre le token et l’utilisateur', () => {
    service.login('a@b.c', 'secret123').subscribe();
    const req = http.expectOne(`${API}/auth/login`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ email: 'a@b.c', password: 'secret123' });
    req.flush({ user: STUDENT, accessToken: 'jwt-token' });
    expect(localStorage.getItem(TOKEN_KEY)).toBe('jwt-token');
    expect(service.user()?.role).toBe('STUDENT');
    expect(service.isLoggedIn()).toBe(true);
  });

  it('login refusé : aucune session créée', () => {
    let failed = false;
    service.login('a@b.c', 'mauvais').subscribe({ error: () => (failed = true) });
    http.expectOne(`${API}/auth/login`).flush({ message: 'Identifiants invalides.' }, { status: 401, statusText: 'Unauthorized' });
    expect(failed).toBe(true);
    expect(service.user()).toBeNull();
    expect(localStorage.getItem(TOKEN_KEY)).toBeNull();
  });

  it('register : envoie la charge utile et ouvre la session', () => {
    const payload = { role: 'COMPANY' as const, email: 'x@y.z', password: 'secret123', companyName: 'ACME' };
    service.register(payload).subscribe();
    const req = http.expectOne(`${API}/auth/register`);
    expect(req.request.body).toEqual(payload);
    req.flush({ user: { id: '2', email: 'x@y.z', role: 'COMPANY' }, accessToken: 'jwt-2' });
    expect(service.user()?.role).toBe('COMPANY');
  });

  it('logout : supprime le token et l’utilisateur', () => {
    localStorage.setItem(TOKEN_KEY, 'jwt');
    service.user.set({ id: '1', email: 'a@b.c', role: 'STUDENT' });
    service.logout();
    expect(localStorage.getItem(TOKEN_KEY)).toBeNull();
    expect(service.user()).toBeNull();
  });

  it('restoreSession : sans token, aucun appel à l’API', async () => {
    await service.restoreSession();
    http.expectNone(`${API}/users/me`);
    expect(service.user()).toBeNull();
  });

  it('restoreSession : avec un token valide, charge l’utilisateur', async () => {
    localStorage.setItem(TOKEN_KEY, 'jwt');
    const done = service.restoreSession();
    http.expectOne(`${API}/users/me`).flush({ ...STUDENT, isActive: true, student: {} });
    await done;
    expect(service.user()).toEqual(STUDENT);
  });

  it('restoreSession : un token expiré (401) est supprimé', async () => {
    localStorage.setItem(TOKEN_KEY, 'vieux-jwt');
    const done = service.restoreSession();
    http.expectOne(`${API}/users/me`).flush({}, { status: 401, statusText: 'Unauthorized' });
    await done;
    expect(localStorage.getItem(TOKEN_KEY)).toBeNull();
    expect(service.user()).toBeNull();
  });
});
