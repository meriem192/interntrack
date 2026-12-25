import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { authInterceptor } from './auth.interceptor';
import { AuthService, TOKEN_KEY } from './auth.service';

describe('authInterceptor', () => {
  let client: HttpClient;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(withInterceptors([authInterceptor])), provideHttpClientTesting()],
    });
    client = TestBed.inject(HttpClient);
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it('ajoute le token dans l’en-tête Authorization', () => {
    localStorage.setItem(TOKEN_KEY, 'jwt-123');
    client.get('/test').subscribe();
    expect(http.expectOne('/test').request.headers.get('Authorization')).toBe('Bearer jwt-123');
  });

  it('n’ajoute rien quand il n’y a pas de token', () => {
    client.get('/test').subscribe();
    expect(http.expectOne('/test').request.headers.has('Authorization')).toBe(false);
  });

  it('401 pendant une session : déconnecte et renvoie vers /login', () => {
    const auth = TestBed.inject(AuthService);
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    auth.user.set({ id: '1', email: 'a@b.c', role: 'STUDENT' });
    localStorage.setItem(TOKEN_KEY, 'expire');
    client.get('/private').subscribe({ error: () => undefined });
    http.expectOne('/private').flush({}, { status: 401, statusText: 'Unauthorized' });
    expect(auth.user()).toBeNull();
    expect(localStorage.getItem(TOKEN_KEY)).toBeNull();
    expect(navigate).toHaveBeenCalled();
  });

  it('401 sur /auth/login : mauvais identifiants, pas de déconnexion forcée', () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    TestBed.inject(AuthService).user.set({ id: '1', email: 'a@b.c', role: 'STUDENT' });
    client.post('/auth/login', {}).subscribe({ error: () => undefined });
    http.expectOne('/auth/login').flush({}, { status: 401, statusText: 'Unauthorized' });
    expect(navigate).not.toHaveBeenCalled();
  });
});
